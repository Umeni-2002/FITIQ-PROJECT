// Rule-based NLU — extracts workout parameters from natural language

export interface ExtractedContext {
  muscles: string[] | null;
  equipment: string[] | null;
  level: string | null;
  goal: string | null;
}

// ─── Synonym maps ─────────────────────────────────────────────────────────────

const MUSCLE_SYNONYMS: Record<string, string[]> = {
  abs: ["abs", "core", "abdomen", "stomach", "six pack", "mid section", "midsection", "belly", "abdominals"],
  "lower back": ["lower back", "lumbar", "low back", "lower back pain"],
  "middle back": ["middle back", "mid back", "rhomboids", "row muscles"],
  lats: ["lats", "back width", "lateral", "latissimus", "wings", "v-taper"],
  traps: ["traps", "trapezius", "neck muscles", "upper traps", "shrug muscles"],
  chest: ["chest", "pecs", "pectoral", "bench", "upper body push"],
  shoulders: ["shoulders", "delts", "deltoids", "rotator cuff", "overhead", "boulder shoulders"],
  biceps: ["biceps", "bicep", "curls", "guns", "arms", "front arm"],
  triceps: ["triceps", "tricep", "back of arm", "arms", "pushdowns"],
  forearms: ["forearms", "forearm", "grip", "wrists", "wrist"],
  quads: ["quads", "quadriceps", "front of legs", "thighs", "knees"],
  hamstrings: ["hamstrings", "hamstring", "back of legs", "posterior chain", "hams"],
  glutes: ["glutes", "glute", "butt", "bum", "booty", "hips", "posterior chain", "gluteus"],
  calves: ["calves", "calf", "lower legs", "calfs"],
  abductors: ["abductors", "abductor", "outer thigh", "hip abductors", "side legs"],
  adductors: ["adductors", "adductor", "inner thigh", "groin", "inner leg"],
  neck: ["neck", "cervical", "neck muscles"],
};

const EQUIPMENT_SYNONYMS: Record<string, string[]> = {
  barbell: ["barbell", "bar", "bb", "olympic bar", "olympic barbell"],
  dumbbells: ["dumbbells", "dumbbell", "db", "dbs", "hand weights", "free weights"],
  kettlebell: ["kettlebell", "kb", "kettlebells"],
  "cable machine": ["cable", "cables", "cable machine", "pulley", "cable station"],
  bench: ["bench", "flat bench", "adjustable bench", "incline bench"],
  "squat rack": ["squat rack", "power rack", "cage", "rack"],
  "pull-up bar": ["pull-up bar", "pullup bar", "chin-up bar", "bar", "monkey bars"],
  "dip bars": ["dip bars", "dip bar", "dips"],
  "resistance band": ["band", "bands", "resistance band", "elastic band", "loop band"],
  "leg press machine": ["leg press", "leg press machine"],
  "leg curl machine": ["leg curl", "hamstring curl machine", "lying curl"],
  "calf raise machine": ["calf machine", "calf raise machine", "standing calf"],
  "hyperextension bench": ["hyperextension", "back extension machine", "roman chair"],
  bodyweight: ["bodyweight", "body weight", "bw", "no equipment", "nothing", "just me", "at home", "calisthenics"],
  "full gym": ["full gym", "full commercial gym", "everything", "all equipment", "fully equipped"],
};

const LEVEL_SYNONYMS: Record<string, string[]> = {
  beginner: [
    "beginner", "new", "newbie", "novice", "just started", "starting out",
    "first time", "never", "no experience", "new to this", "pretty new",
    "not sure what i'm doing", "basic",
  ],
  intermediate: [
    "intermediate", "some experience", "been going for", "trained for",
    "a few months", "a year", "couple years", "moderate", "casual",
    "semi-regular", "know the basics",
  ],
  expert: [
    "expert", "advanced", "experienced", "serious", "competitive",
    "long time", "years of training", "heavy lifter", "athlete",
  ],
  any: ["any", "doesn't matter", "no preference", "all levels"],
};

const GOAL_SYNONYMS: Record<string, string[]> = {
  weight_loss: [
    "weight loss", "lose weight", "lose fat", "cut", "cutting",
    "burn fat", "slim down", "lean out", "fat loss", "cardio",
    "drop weight", "shred", "get lean",
  ],
  muscle_gain: [
    "muscle", "gain muscle", "build muscle", "bulk", "bulking",
    "hypertrophy", "get bigger", "grow", "mass", "size", "aesthetic",
  ],
  strength: [
    "strength", "strong", "powerlifting", "lift heavy", "1rm",
    "max out", "power", "strongman",
  ],
  endurance: [
    "endurance", "stamina", "conditioning", "cardio", "aerobic",
    "last longer", "fatigue", "circuit", "high reps",
  ],
  general_fitness: [
    "general fitness", "fit", "stay healthy", "healthy", "overall",
    "general", "just workout", "not sure", "maintain", "active",
  ],
};

// ─── Extraction helpers ───────────────────────────────────────────────────────

function extractMuscles(text: string): string[] | null {
  const lower = text.toLowerCase();
  const found: string[] = [];
  for (const [muscle, synonyms] of Object.entries(MUSCLE_SYNONYMS)) {
    if (synonyms.some((s) => lower.includes(s))) {
      found.push(muscle);
    }
  }
  return found.length > 0 ? [...new Set(found)] : null;
}

function extractEquipment(text: string): string[] | null {
  const lower = text.toLowerCase();
  // Full-gym shortcut
  if (["full gym", "full commercial gym", "everything", "all equipment", "fully equipped"].some((s) => lower.includes(s))) {
    return ["full gym"];
  }
  const found: string[] = [];
  for (const [equip, synonyms] of Object.entries(EQUIPMENT_SYNONYMS)) {
    if (equip === "full gym") continue;
    if (synonyms.some((s) => lower.includes(s))) {
      found.push(equip);
    }
  }
  // If nothing found but message mentions "home" or "no gym", assume bodyweight
  if (found.length === 0 && /\b(home|no gym|no equipment|nothing|just bodyweight)\b/.test(lower)) {
    return ["bodyweight"];
  }
  return found.length > 0 ? [...new Set(found)] : null;
}

function extractLevel(text: string): string | null {
  const lower = text.toLowerCase();
  for (const [level, synonyms] of Object.entries(LEVEL_SYNONYMS)) {
    if (synonyms.some((s) => lower.includes(s))) {
      return level;
    }
  }
  return null;
}

function extractGoal(text: string): string | null {
  const lower = text.toLowerCase();
  for (const [goal, synonyms] of Object.entries(GOAL_SYNONYMS)) {
    if (synonyms.some((s) => lower.includes(s))) {
      return goal;
    }
  }
  return null;
}

/**
 * Merge newly extracted fields onto the existing context.
 * Existing values are never overwritten if the new extraction returns null.
 */
export function updateContext(
  current: ExtractedContext,
  newMessage: string,
): ExtractedContext {
  const extracted = {
    muscles: extractMuscles(newMessage),
    equipment: extractEquipment(newMessage),
    level: extractLevel(newMessage),
    goal: extractGoal(newMessage),
  };

  return {
    muscles: extracted.muscles ?? current.muscles,
    equipment: extracted.equipment ?? current.equipment,
    level: extracted.level ?? current.level,
    goal: extracted.goal ?? current.goal,
  };
}

/**
 * Return which required fields are still missing.
 */
export function missingFields(ctx: ExtractedContext): string[] {
  const missing: string[] = [];
  if (!ctx.muscles || ctx.muscles.length === 0) missing.push("muscles");
  if (!ctx.equipment || ctx.equipment.length === 0) missing.push("equipment");
  if (!ctx.level) missing.push("level");
  if (!ctx.goal) missing.push("goal");
  return missing;
}

/**
 * Generate a natural-language bot reply given the current context and what's missing.
 */
export function generateBotReply(
  userMessage: string,
  context: ExtractedContext,
  missing: string[],
  sessionTitle?: string,
): string {
  // Full context — generate session
  if (missing.length === 0 && sessionTitle) {
    const muscleLabel = (context.muscles ?? []).join(" and ");
    const levelLabel = context.level === "any" ? "" : `${context.level} `;
    const goalLabel = (context.goal ?? "general fitness").replace("_", " ");
    return `Got it — here's a ${levelLabel}${muscleLabel} session focused on ${goalLabel}. Let me know if you want to swap anything out or adjust the difficulty.`;
  }

  // Partial context — ask for the most important missing field
  const firstMissing = missing[0];
  const hasAny = Object.values(context).some((v) => v !== null && (Array.isArray(v) ? v.length > 0 : true));

  if (!hasAny) {
    return "What are we training today, and what have you got to work with?";
  }

  const followUps: Record<string, string> = {
    muscles: "Which muscle group do you want to target — chest, back, legs, arms, or something else?",
    equipment: "What equipment do you have available? Dumbbells at home, a full gym, or something in between?",
    level: "How would you describe your training experience — beginner, intermediate, or more advanced?",
    goal: "What's the goal today — building muscle, losing fat, pure strength, or something else?",
  };

  return followUps[firstMissing] ?? "Tell me a bit more about what you're looking for.";
}

/**
 * Handle a modification request (swap, harder, easier, no equipment).
 */
export function isModificationRequest(text: string): boolean {
  const lower = text.toLowerCase();
  return /\b(swap|replace|change|different|instead|harder|easier|modify|adjust|no|don'?t have)\b/.test(lower);
}
