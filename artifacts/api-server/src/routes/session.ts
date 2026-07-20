import { Router } from "express";
import { openai, CHAT_MODEL } from "../lib/openai.js";
import {
  buildSession,
  ALL_MUSCLES,
  ALL_EQUIPMENT,
  ALL_GOALS,
  ALL_LEVELS,
} from "../lib/exercises.js";
import type { Goal, ExerciseLevel } from "../lib/exercises.js";

const router = Router();

router.get("/session/options", (_req, res) => {
  res.json({
    muscles: ALL_MUSCLES,
    equipment: ALL_EQUIPMENT,
    levels: ALL_LEVELS,
    goals: ALL_GOALS,
  });
});

type ExerciseEnhancement = {
  name: string;
  riskNote: string;
  prehab: string;
  coachingCue: string;
};

async function enhanceExercises(
  exercises: Array<{ name: string; injuryRisk?: string; prehab?: string }>,
  muscles: string[],
  goal: string,
  level: string,
): Promise<Record<string, ExerciseEnhancement>> {
  const exerciseList = exercises.map((e) => e.name).join(", ");
  const prompt = `You are an expert strength & conditioning coach. For each exercise listed below, provide a JSON response with specific, actionable coaching cues for a ${level} athlete training for ${goal}, targeting ${muscles.join(", ")}.

Exercises: ${exerciseList}

Respond with a JSON object where each key is the exact exercise name, and each value has:
- "riskNote": one concise sentence on the main injury risk and how to avoid it
- "prehab": one specific warm-up or activation exercise to do beforehand  
- "coachingCue": one powerful coaching cue to maximize the movement (e.g. "Drive your elbows to your hips, not down")

Be specific, technical, and practical. No fluff. JSON only, no markdown.`;

  try {
    const completion = await openai.chat.completions.create({
      model: CHAT_MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      max_tokens: 1024,
      temperature: 0.4,
    });

    const raw = completion.choices[0]?.message?.content ?? "{}";
    return JSON.parse(raw) as Record<string, ExerciseEnhancement>;
  } catch {
    return {};
  }
}

router.post("/session/generate", async (req, res) => {
  try {
    const { muscles, equipment, level, goal } = req.body as {
      muscles: string[];
      equipment: string[];
      level: string;
      goal: string;
    };

    if (!muscles || !Array.isArray(muscles) || muscles.length === 0) {
      res.status(400).json({ error: "muscles is required and must be a non-empty array" });
      return;
    }
    if (!equipment || !Array.isArray(equipment)) {
      res.status(400).json({ error: "equipment is required and must be an array" });
      return;
    }
    if (!level) {
      res.status(400).json({ error: "level is required" });
      return;
    }
    if (!goal) {
      res.status(400).json({ error: "goal is required" });
      return;
    }

    const validLevels: ExerciseLevel[] = ["any", "beginner", "intermediate", "expert"];
    const validGoals: Goal[] = ["weight_loss", "muscle_gain", "strength", "endurance", "general_fitness"];

    if (!validLevels.includes(level as ExerciseLevel)) {
      res.status(400).json({ error: `level must be one of: ${validLevels.join(", ")}` });
      return;
    }
    if (!validGoals.includes(goal as Goal)) {
      res.status(400).json({ error: `goal must be one of: ${validGoals.join(", ")}` });
      return;
    }

    const exerciseCount = typeof req.body.exerciseCount === "number"
      ? Math.min(8, Math.max(2, Math.round(req.body.exerciseCount)))
      : 4;
    const includeSuperset = req.body.includeSuperset !== false;

    // Build the base session
    const session = buildSession(muscles, equipment, level as ExerciseLevel, goal as Goal, exerciseCount, includeSuperset);

    // Collect all main exercises for AI enhancement
    const allMainExercises = [
      ...session.mainExercises,
      ...(session.superset
        ? [session.superset.exerciseA, session.superset.exerciseB]
        : []),
    ];

    // Enhance with AI coaching notes (run in parallel with a timeout)
    const enhancementsPromise = enhanceExercises(allMainExercises, muscles, goal, level);
    const timeoutPromise = new Promise<Record<string, ExerciseEnhancement>>((resolve) =>
      setTimeout(() => resolve({}), 8000)
    );
    const enhancements = await Promise.race([enhancementsPromise, timeoutPromise]);

    // Merge AI enhancements into the session
    function applyEnhancements<T extends { name: string; riskNote: string; prehab: string }>(
      exercises: T[]
    ): (T & { coachingCue?: string })[] {
      return exercises.map((ex) => {
        const enh = enhancements[ex.name];
        if (!enh) return ex;
        return {
          ...ex,
          riskNote: enh.riskNote || ex.riskNote,
          prehab: enh.prehab || ex.prehab,
          coachingCue: enh.coachingCue,
        };
      });
    }

    const enhancedSession = {
      ...session,
      mainExercises: applyEnhancements(session.mainExercises),
      superset: session.superset
        ? {
            ...session.superset,
            exerciseA: applyEnhancements([session.superset.exerciseA])[0],
            exerciseB: applyEnhancements([session.superset.exerciseB])[0],
          }
        : session.superset,
    };

    res.json(enhancedSession);
  } catch (err) {
    req.log.error({ err }, "session/generate error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
