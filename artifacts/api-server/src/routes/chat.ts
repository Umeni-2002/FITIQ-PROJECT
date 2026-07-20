import { Router } from "express";
import { openai, CHAT_MODEL } from "../lib/openai.js";
import { buildSession, ALL_MUSCLES, ALL_EQUIPMENT, ALL_LEVELS, ALL_GOALS } from "../lib/exercises.js";
import type { Goal, ExerciseLevel } from "../lib/exercises.js";

const router = Router();

const SYSTEM_PROMPT = `You are FitIQ, an expert, no-nonsense fitness coach. Your job is to have a natural conversation with the user to gather four pieces of information needed to build their workout session:

1. **muscles** — which muscle groups to target (pick from: ${ALL_MUSCLES.join(", ")})
2. **equipment** — what they have available (pick from: ${ALL_EQUIPMENT.join(", ")})
3. **level** — their fitness level (one of: ${ALL_LEVELS.join(", ")})
4. **goal** — their training goal (one of: ${ALL_GOALS.join(", ")})

Guidelines:
- Be conversational, direct, and motivating. Match the user's energy.
- Try to gather multiple pieces of info from a single user message when possible.
- Ask for the most important missing piece first. Don't bombard with multiple questions.
- When you have identified all four, say something like "Perfect — building your session now." (keep it short).
- If the user asks for modifications or changes after a session is shown, acknowledge what you'll change and confirm.

IMPORTANT: You MUST respond with valid JSON only — no markdown fences, no extra text:
{
  "reply": "your conversational response here",
  "muscles": ["chest", "triceps"] or null,
  "equipment": ["dumbbells", "bodyweight"] or null,
  "level": "beginner" or null,
  "goal": "muscle_gain" or null
}

Only set fields you are confident about from the conversation. Set to null if unknown.
Valid muscles: ${ALL_MUSCLES.join(", ")}
Valid equipment: ${ALL_EQUIPMENT.join(", ")}
Valid levels: ${ALL_LEVELS.join(", ")}
Valid goals: ${ALL_GOALS.join(", ")}`;

type RawContext = {
  muscles: string[] | null;
  equipment: string[] | null;
  level: string | null;
  goal: string | null;
};

function mergeContext(existing: RawContext, extracted: Partial<RawContext>): RawContext {
  return {
    muscles: extracted.muscles?.length ? extracted.muscles : existing.muscles,
    equipment: extracted.equipment?.length ? extracted.equipment : existing.equipment,
    level: extracted.level ?? existing.level,
    goal: extracted.goal ?? existing.goal,
  };
}

function missingFields(ctx: RawContext): string[] {
  const missing: string[] = [];
  if (!ctx.muscles?.length) missing.push("muscles");
  if (!ctx.equipment?.length) missing.push("equipment");
  if (!ctx.level) missing.push("level");
  if (!ctx.goal) missing.push("goal");
  return missing;
}

router.post("/chat/message", async (req, res) => {
  try {
    const { message, history, context: rawContext } = req.body as {
      message: string;
      history: Array<{ role: string; content: string; timestamp: string }>;
      context: RawContext;
    };

    if (!message || typeof message !== "string") {
      res.status(400).json({ error: "message is required" });
      return;
    }

    // Build conversation history for the LLM
    const chatMessages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: "system", content: SYSTEM_PROMPT },
    ];

    // Add prior turns (skip the initial greeting)
    for (const h of history) {
      if (h.role === "assistant" || h.role === "user") {
        chatMessages.push({
          role: h.role as "assistant" | "user",
          content: h.content,
        });
      }
    }

    // Include existing context so GPT knows what we already know
    const contextSummary = [
      rawContext.muscles?.length ? `Muscles already known: ${rawContext.muscles.join(", ")}` : null,
      rawContext.equipment?.length ? `Equipment already known: ${rawContext.equipment.join(", ")}` : null,
      rawContext.level ? `Level already known: ${rawContext.level}` : null,
      rawContext.goal ? `Goal already known: ${rawContext.goal}` : null,
    ].filter(Boolean);

    const userContent = contextSummary.length
      ? `[Context so far — ${contextSummary.join("; ")}]\n\nUser: ${message}`
      : message;

    chatMessages.push({ role: "user", content: userContent });

    const completion = await openai.chat.completions.create({
      model: CHAT_MODEL,
      messages: chatMessages,
      response_format: { type: "json_object" },
      max_tokens: 512,
      temperature: 0.7,
    });

    const raw = completion.choices[0]?.message?.content ?? "{}";

    let parsed: { reply?: string; muscles?: string[] | null; equipment?: string[] | null; level?: string | null; goal?: string | null } = {};
    try {
      parsed = JSON.parse(raw);
    } catch {
      req.log.warn({ raw }, "GPT returned non-JSON — falling back");
      parsed = { reply: raw };
    }

    const replyText = parsed.reply ?? "Let me know what you're working on today.";

    // Merge extracted context with existing
    const updatedContext = mergeContext(rawContext, {
      muscles: parsed.muscles ?? null,
      equipment: parsed.equipment ?? null,
      level: parsed.level ?? null,
      goal: parsed.goal ?? null,
    });

    // Build session if all fields are now known
    let sessionResult = null;
    if (missingFields(updatedContext).length === 0) {
      const level = (updatedContext.level ?? "any") as ExerciseLevel;
      const goal = (updatedContext.goal ?? "general_fitness") as Goal;
      const muscles = updatedContext.muscles ?? [];
      const equipment = updatedContext.equipment ?? ["bodyweight"];
      sessionResult = buildSession(muscles, equipment, level, goal);
    }

    res.json({
      reply: replyText,
      updatedContext,
      session: sessionResult,
    });
  } catch (err) {
    req.log.error({ err }, "chat/message error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
