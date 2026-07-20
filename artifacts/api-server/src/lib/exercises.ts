// Exercise database — muscle × equipment × level taxonomy

export type ExerciseLevel = "beginner" | "intermediate" | "expert" | "any";
export type Goal = "weight_loss" | "muscle_gain" | "strength" | "endurance" | "general_fitness";

export interface ExerciseDef {
  name: string;
  muscles: string[];
  equipment: string[];
  level: ExerciseLevel[];
  sets: { [goal in Goal]: number };
  reps: { [goal in Goal]: string };
  rest: { [goal in Goal]: string };
  injuryRisk: string;
  prehab: string;
}

const DB: ExerciseDef[] = [
  // ── CHEST ──────────────────────────────────────────────────────────────
  {
    name: "Barbell Bench Press",
    muscles: ["chest"],
    equipment: ["barbell", "bench"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 5, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "8-12", strength: "3-5", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "45 sec", muscle_gain: "90 sec", strength: "3 min", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Shoulder anterior capsule strain if elbows flare excessively past 90°",
    prehab: "Band pull-aparts and face pulls before pressing to activate rear delts and external rotators",
  },
  {
    name: "Dumbbell Bench Press",
    muscles: ["chest"],
    equipment: ["dumbbells", "bench"],
    level: ["beginner", "intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 4, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "8-12", strength: "6-8", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "45 sec", muscle_gain: "90 sec", strength: "2 min", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Pec tear risk when going too wide at the bottom — keep dumbbells at a 45° angle",
    prehab: "Doorway chest stretch held for 30 sec each side before pressing",
  },
  {
    name: "Push-Up",
    muscles: ["chest", "triceps", "shoulders"],
    equipment: ["bodyweight"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 4, endurance: 4, general_fitness: 3 },
    reps: { weight_loss: "15-20", muscle_gain: "12-15", strength: "8-12", endurance: "20-25", general_fitness: "12-15" },
    rest: { weight_loss: "30 sec", muscle_gain: "60 sec", strength: "90 sec", endurance: "20 sec", general_fitness: "45 sec" },
    injuryRisk: "Wrist extension overload — keep neutral alignment, avoid wrist collapse",
    prehab: "Wrist circles and forearm flexor stretches before loading",
  },
  {
    name: "Incline Dumbbell Press",
    muscles: ["chest", "shoulders"],
    equipment: ["dumbbells", "bench"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 4, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "8-12", strength: "6-8", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "45 sec", muscle_gain: "90 sec", strength: "2 min", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "AC joint stress at steep inclines — keep angle between 30-45°",
    prehab: "Thoracic extension over a foam roller to open upper-back mobility before upper chest pressing",
  },
  {
    name: "Cable Chest Fly",
    muscles: ["chest"],
    equipment: ["cable machine"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15", muscle_gain: "10-12", strength: "8", endurance: "20", general_fitness: "12" },
    rest: { weight_loss: "40 sec", muscle_gain: "75 sec", strength: "90 sec", endurance: "25 sec", general_fitness: "60 sec" },
    injuryRisk: "Anterior shoulder strain if arms travel too far behind the torso",
    prehab: "Rotator cuff warm-up: 15 reps each of internal/external rotation with a light band",
  },

  // ── SHOULDERS ──────────────────────────────────────────────────────────
  {
    name: "Dumbbell Overhead Press",
    muscles: ["shoulders", "triceps"],
    equipment: ["dumbbells"],
    level: ["beginner", "intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 5, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "8-12", strength: "5-6", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "45 sec", muscle_gain: "90 sec", strength: "3 min", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Subacromial impingement if pressing with internally rotated shoulders — externally rotate before pressing",
    prehab: "Shoulder CARs (controlled articular rotations) — 5 slow full circles each arm",
  },
  {
    name: "Lateral Raise",
    muscles: ["shoulders"],
    equipment: ["dumbbells"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15", muscle_gain: "12-15", strength: "10", endurance: "20", general_fitness: "12-15" },
    rest: { weight_loss: "30 sec", muscle_gain: "60 sec", strength: "75 sec", endurance: "20 sec", general_fitness: "45 sec" },
    injuryRisk: "Impingement at the top — thumb up (plane of scapula) and stop at ear height",
    prehab: "Thoracic rotation stretch — 10 reps each side to ensure scapular upward rotation",
  },
  {
    name: "Arnold Press",
    muscles: ["shoulders"],
    equipment: ["dumbbells"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 4, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12", muscle_gain: "10-12", strength: "6-8", endurance: "15", general_fitness: "10" },
    rest: { weight_loss: "45 sec", muscle_gain: "75 sec", strength: "2 min", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Rotator cuff strain during the rotation phase if done too fast — control the tempo",
    prehab: "Posterior shoulder stretch — 30 sec cross-body hold each side",
  },

  // ── BACK ───────────────────────────────────────────────────────────────
  {
    name: "Pull-Up",
    muscles: ["lats", "middle back"],
    equipment: ["pull-up bar"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 5, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "10-12", muscle_gain: "6-10", strength: "3-5", endurance: "15", general_fitness: "8-10" },
    rest: { weight_loss: "60 sec", muscle_gain: "90 sec", strength: "3 min", endurance: "30 sec", general_fitness: "75 sec" },
    injuryRisk: "Bicep tendon strain at the bottom — engage scapula before pulling and avoid passive hang",
    prehab: "Dead hang for 20 sec and band-assisted scapular depressions before sets",
  },
  {
    name: "Lat Pulldown",
    muscles: ["lats"],
    equipment: ["cable machine"],
    level: ["beginner", "intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 4, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "8-12", strength: "6-8", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "45 sec", muscle_gain: "90 sec", strength: "2 min", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Shoulder impingement if pulling behind the neck — always pull to upper chest",
    prehab: "Scapular depressions — 10 reps with arms hanging on the bar before loading",
  },
  {
    name: "Dumbbell Row",
    muscles: ["lats", "middle back", "traps"],
    equipment: ["dumbbells", "bench"],
    level: ["beginner", "intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 4, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "8-12", strength: "6-8", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "45 sec", muscle_gain: "75 sec", strength: "2 min", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Lumbar flexion injury if lower back rounds under load — brace core and maintain neutral spine",
    prehab: "Cat-cow mobility — 10 reps to warm up thoracic extensors before heavy rows",
  },
  {
    name: "Barbell Deadlift",
    muscles: ["lower back", "lats", "hamstrings", "glutes"],
    equipment: ["barbell"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 5, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "10", muscle_gain: "6-8", strength: "3-5", endurance: "12", general_fitness: "8" },
    rest: { weight_loss: "90 sec", muscle_gain: "2 min", strength: "4 min", endurance: "60 sec", general_fitness: "2 min" },
    injuryRisk: "L4-L5 disc herniation risk with lumbar rounding — brace hard, hinge at hip, maintain neutral spine throughout",
    prehab: "Hip 90/90 stretch and glute activation (clamshells × 15) before loading the hip hinge",
  },
  {
    name: "Face Pull",
    muscles: ["traps", "shoulders"],
    equipment: ["cable machine"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15-20", muscle_gain: "12-15", strength: "12", endurance: "20", general_fitness: "15" },
    rest: { weight_loss: "30 sec", muscle_gain: "60 sec", strength: "60 sec", endurance: "20 sec", general_fitness: "45 sec" },
    injuryRisk: "Rotator cuff irritation if elbow trajectory drops below shoulder height — keep elbows high",
    prehab: "This exercise is itself a prehab movement — perform it early in back sessions for shoulder health",
  },

  // ── BICEPS ─────────────────────────────────────────────────────────────
  {
    name: "Barbell Curl",
    muscles: ["biceps"],
    equipment: ["barbell"],
    level: ["beginner", "intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 4, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "8-12", strength: "5-6", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "40 sec", muscle_gain: "75 sec", strength: "2 min", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Bicipital tendon strain at the elbow if using excessive momentum — keep elbows fixed at sides",
    prehab: "Wrist flexor stretch and forearm rolling before heavy curls to reduce elbow medial tendinopathy risk",
  },
  {
    name: "Dumbbell Hammer Curl",
    muscles: ["biceps", "forearms"],
    equipment: ["dumbbells"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "10-12", strength: "8", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "40 sec", muscle_gain: "60 sec", strength: "90 sec", endurance: "25 sec", general_fitness: "60 sec" },
    injuryRisk: "Brachialis tendon strain if done with supinated grip — keep thumb facing up throughout",
    prehab: "Forearm pronation/supination stretches before arm training",
  },
  {
    name: "Concentration Curl",
    muscles: ["biceps"],
    equipment: ["dumbbells"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "10-12", strength: "8-10", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "40 sec", muscle_gain: "60 sec", strength: "90 sec", endurance: "25 sec", general_fitness: "45 sec" },
    injuryRisk: "Distal bicep tendon stress if range is forced at top — stop just short of full contraction",
    prehab: "Elbow flexion warm-up: light resistance band curls × 20 before loading",
  },

  // ── TRICEPS ────────────────────────────────────────────────────────────
  {
    name: "Tricep Dips",
    muscles: ["triceps", "chest"],
    equipment: ["dip bars", "bench"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 5, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "8-12", strength: "5-8", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "45 sec", muscle_gain: "90 sec", strength: "3 min", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Anterior shoulder capsule strain if leaning too far forward — keep torso upright",
    prehab: "Doorway chest stretch 30 sec each side and shoulder CARs before dips",
  },
  {
    name: "Overhead Tricep Extension",
    muscles: ["triceps"],
    equipment: ["dumbbells"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "10-12", strength: "8", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "40 sec", muscle_gain: "75 sec", strength: "90 sec", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Elbow joint irritation if range of motion is excessive — lower only until upper arm is parallel to floor",
    prehab: "Tricep cross-body stretch held 20 sec each arm before overhead extension work",
  },
  {
    name: "Cable Tricep Pushdown",
    muscles: ["triceps"],
    equipment: ["cable machine"],
    level: ["beginner", "intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15", muscle_gain: "10-12", strength: "8", endurance: "20", general_fitness: "12-15" },
    rest: { weight_loss: "35 sec", muscle_gain: "60 sec", strength: "75 sec", endurance: "25 sec", general_fitness: "45 sec" },
    injuryRisk: "Medial elbow stress if elbows drift forward under load — keep them pinned at sides",
    prehab: "Forearm flexor self-massage before elbow extension exercises to reduce medial tendon tension",
  },

  // ── QUADS / LEGS ───────────────────────────────────────────────────────
  {
    name: "Barbell Back Squat",
    muscles: ["quads", "glutes", "hamstrings"],
    equipment: ["barbell", "squat rack"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 4, muscle_gain: 4, strength: 5, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "8-12", strength: "3-5", endurance: "15-20", general_fitness: "10" },
    rest: { weight_loss: "60 sec", muscle_gain: "2 min", strength: "4 min", endurance: "45 sec", general_fitness: "90 sec" },
    injuryRisk: "Patellar tendon stress and knee valgus if knees cave inward — cue knees out, drive through full foot",
    prehab: "Hip flexor stretch and glute activation (banded clamshells × 15) before squatting",
  },
  {
    name: "Goblet Squat",
    muscles: ["quads", "glutes"],
    equipment: ["dumbbells", "kettlebell"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15-20", muscle_gain: "10-15", strength: "8-10", endurance: "20-25", general_fitness: "12-15" },
    rest: { weight_loss: "40 sec", muscle_gain: "75 sec", strength: "90 sec", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Heel rise if ankles are tight — use a heel elevation or focus on ankle dorsiflexion mobility",
    prehab: "Ankle circles and calf stretches before squat sessions",
  },
  {
    name: "Dumbbell Lunge",
    muscles: ["quads", "glutes", "hamstrings"],
    equipment: ["dumbbells"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12 each", muscle_gain: "10 each", strength: "8 each", endurance: "15 each", general_fitness: "10-12 each" },
    rest: { weight_loss: "40 sec", muscle_gain: "75 sec", strength: "90 sec", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Patellar tracking issues if front knee travels excessively past toes — step long",
    prehab: "Hip flexor stretch in lunge position 30 sec each side before loading",
  },
  {
    name: "Leg Press",
    muscles: ["quads", "glutes"],
    equipment: ["leg press machine"],
    level: ["beginner", "intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 4, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15-20", muscle_gain: "10-12", strength: "6-8", endurance: "20-25", general_fitness: "12-15" },
    rest: { weight_loss: "45 sec", muscle_gain: "90 sec", strength: "2 min", endurance: "30 sec", general_fitness: "75 sec" },
    injuryRisk: "Lumbar flexion at the bottom if lowering too deep — stop before hips tuck under",
    prehab: "Foam roll IT band and quads 60 sec each side before leg pressing",
  },

  // ── HAMSTRINGS ─────────────────────────────────────────────────────────
  {
    name: "Romanian Deadlift",
    muscles: ["hamstrings", "lower back", "glutes"],
    equipment: ["barbell", "dumbbells"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 4, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "8-12", strength: "5-6", endurance: "15", general_fitness: "10" },
    rest: { weight_loss: "60 sec", muscle_gain: "90 sec", strength: "2 min", endurance: "45 sec", general_fitness: "75 sec" },
    injuryRisk: "Hamstring proximal tendon avulsion if hinging aggressively with tight hamstrings — warm up fully",
    prehab: "Standing hamstring stretch with slight knee bend and hip hinge × 10 before loading",
  },
  {
    name: "Leg Curl",
    muscles: ["hamstrings"],
    equipment: ["leg curl machine"],
    level: ["beginner", "intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15", muscle_gain: "10-12", strength: "8", endurance: "20", general_fitness: "12" },
    rest: { weight_loss: "35 sec", muscle_gain: "75 sec", strength: "90 sec", endurance: "25 sec", general_fitness: "60 sec" },
    injuryRisk: "Hamstring proximal tendon irritation if set too heavy — control the eccentric phase",
    prehab: "Forward fold hamstring stretch 30 sec, then hip hinge with band for warm-up activation",
  },

  // ── GLUTES ─────────────────────────────────────────────────────────────
  {
    name: "Hip Thrust",
    muscles: ["glutes", "hamstrings"],
    equipment: ["barbell", "bench"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 5, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15", muscle_gain: "10-12", strength: "5-6", endurance: "20", general_fitness: "12" },
    rest: { weight_loss: "45 sec", muscle_gain: "90 sec", strength: "3 min", endurance: "30 sec", general_fitness: "60 sec" },
    injuryRisk: "Lumbar hyperextension at the top — squeeze glutes and keep ribs down, not arching back",
    prehab: "Banded clamshells × 15 and glute bridges × 20 to pre-activate before loaded thrusts",
  },
  {
    name: "Glute Bridge",
    muscles: ["glutes", "hamstrings"],
    equipment: ["bodyweight"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15-20", muscle_gain: "12-15", strength: "10-12", endurance: "20-25", general_fitness: "15" },
    rest: { weight_loss: "30 sec", muscle_gain: "60 sec", strength: "60 sec", endurance: "20 sec", general_fitness: "45 sec" },
    injuryRisk: "Hamstring cramp if initiated with hamstrings instead of glutes — focus squeeze at glute, not knee",
    prehab: "Hip flexor kneeling stretch 30 sec each side to allow full hip extension",
  },

  // ── CALVES ─────────────────────────────────────────────────────────────
  {
    name: "Standing Calf Raise",
    muscles: ["calves"],
    equipment: ["bodyweight", "dumbbells", "calf raise machine"],
    level: ["beginner", "intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 4, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "20-25", muscle_gain: "12-15", strength: "8-10", endurance: "25-30", general_fitness: "15-20" },
    rest: { weight_loss: "30 sec", muscle_gain: "60 sec", strength: "90 sec", endurance: "20 sec", general_fitness: "45 sec" },
    injuryRisk: "Achilles tendon stress if done on a flat surface with limited range — use a step edge for full ROM",
    prehab: "Calf foam rolling and static soleus stretch (bent-knee) 30 sec before calf work",
  },

  // ── ABS / CORE ─────────────────────────────────────────────────────────
  {
    name: "Plank",
    muscles: ["abs", "lower back"],
    equipment: ["bodyweight"],
    level: ["beginner", "intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 4, general_fitness: 3 },
    reps: { weight_loss: "30-45 sec", muscle_gain: "30-45 sec", strength: "45-60 sec", endurance: "60-90 sec", general_fitness: "30-45 sec" },
    rest: { weight_loss: "30 sec", muscle_gain: "30 sec", strength: "60 sec", endurance: "20 sec", general_fitness: "30 sec" },
    injuryRisk: "Lumbar sagging overloads lumbar extensors — keep hips level with shoulders, core tight",
    prehab: "Dead bug exercise × 10 each side before planking to activate deep stabilizers",
  },
  {
    name: "Hanging Leg Raise",
    muscles: ["abs"],
    equipment: ["pull-up bar"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "10-12", strength: "10-12", endurance: "15-20", general_fitness: "10-12" },
    rest: { weight_loss: "40 sec", muscle_gain: "60 sec", strength: "60 sec", endurance: "25 sec", general_fitness: "45 sec" },
    injuryRisk: "Hip flexor tendon overload if using momentum — use slow, controlled tempo with full knee extension",
    prehab: "Hip flexor stretch and dead hang 20 sec before hanging core work",
  },
  {
    name: "Cable Crunch",
    muscles: ["abs"],
    equipment: ["cable machine"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15-20", muscle_gain: "12-15", strength: "10-12", endurance: "20", general_fitness: "12-15" },
    rest: { weight_loss: "35 sec", muscle_gain: "60 sec", strength: "60 sec", endurance: "25 sec", general_fitness: "45 sec" },
    injuryRisk: "Cervical spine strain if pulling with neck — keep hands stationary at head, flex at thoracic spine",
    prehab: "Cat-cow mobility × 10 and thoracic rotation stretches before spinal flexion work",
  },
  {
    name: "Mountain Climbers",
    muscles: ["abs", "shoulders"],
    equipment: ["bodyweight"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 4, muscle_gain: 3, strength: 3, endurance: 4, general_fitness: 3 },
    reps: { weight_loss: "30 sec", muscle_gain: "20 each", strength: "20 each", endurance: "45 sec", general_fitness: "30 sec" },
    rest: { weight_loss: "20 sec", muscle_gain: "45 sec", strength: "45 sec", endurance: "15 sec", general_fitness: "30 sec" },
    injuryRisk: "Wrist hyperextension under load — keep wrist stacked under shoulder, core braced to avoid hip sagging",
    prehab: "Wrist circles and forearm stretches before high-rep bodyweight work",
  },

  // ── LOWER BACK ─────────────────────────────────────────────────────────
  {
    name: "Back Extension",
    muscles: ["lower back", "glutes"],
    equipment: ["hyperextension bench"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15", muscle_gain: "12", strength: "10", endurance: "20", general_fitness: "12-15" },
    rest: { weight_loss: "40 sec", muscle_gain: "60 sec", strength: "75 sec", endurance: "30 sec", general_fitness: "45 sec" },
    injuryRisk: "Lumbar hyperextension injuries if going past parallel — stop at neutral spine",
    prehab: "Child's pose 30 sec and cat-cow × 10 before lower back extension work",
  },
  {
    name: "Superman Hold",
    muscles: ["lower back", "glutes"],
    equipment: ["bodyweight"],
    level: ["beginner"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "12-15", muscle_gain: "12", strength: "10", endurance: "15-20", general_fitness: "12" },
    rest: { weight_loss: "30 sec", muscle_gain: "45 sec", strength: "60 sec", endurance: "20 sec", general_fitness: "40 sec" },
    injuryRisk: "Spinal compression if loaded too heavily or held too long — body weight only, 2-3 sec hold",
    prehab: "Gentle cat-cow before any lumbar extension exercise",
  },

  // ── TRAPS ──────────────────────────────────────────────────────────────
  {
    name: "Barbell Shrug",
    muscles: ["traps"],
    equipment: ["barbell"],
    level: ["intermediate", "expert"],
    sets: { weight_loss: 3, muscle_gain: 4, strength: 4, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15", muscle_gain: "10-12", strength: "6-8", endurance: "20", general_fitness: "12" },
    rest: { weight_loss: "35 sec", muscle_gain: "75 sec", strength: "2 min", endurance: "25 sec", general_fitness: "60 sec" },
    injuryRisk: "Cervical disc compression if shrugging with neck in flexion — keep chin tucked, shrug straight up",
    prehab: "Neck side flexion stretches and levator scapulae release before heavy traps work",
  },

  // ── FOREARMS ───────────────────────────────────────────────────────────
  {
    name: "Wrist Curl",
    muscles: ["forearms"],
    equipment: ["dumbbells", "barbell"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "20", muscle_gain: "15-20", strength: "12", endurance: "25", general_fitness: "15-20" },
    rest: { weight_loss: "25 sec", muscle_gain: "45 sec", strength: "60 sec", endurance: "20 sec", general_fitness: "40 sec" },
    injuryRisk: "Medial epicondyle (golfer's elbow) stress from excessive load — use light weight and full ROM",
    prehab: "Forearm flexor and extensor stretches 30 sec each before direct forearm work",
  },

  // ── ADDUCTORS / ABDUCTORS ──────────────────────────────────────────────
  {
    name: "Cable Hip Abduction",
    muscles: ["abductors", "glutes"],
    equipment: ["cable machine"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15 each", muscle_gain: "12-15 each", strength: "10 each", endurance: "20 each", general_fitness: "12-15 each" },
    rest: { weight_loss: "35 sec", muscle_gain: "60 sec", strength: "75 sec", endurance: "25 sec", general_fitness: "45 sec" },
    injuryRisk: "IT band syndrome if swinging the leg — control the movement, stop at hip height",
    prehab: "Lateral band walk × 15 each direction before abductor isolation",
  },
  {
    name: "Cable Hip Adduction",
    muscles: ["adductors"],
    equipment: ["cable machine"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15 each", muscle_gain: "12-15 each", strength: "10 each", endurance: "20 each", general_fitness: "12-15 each" },
    rest: { weight_loss: "35 sec", muscle_gain: "60 sec", strength: "75 sec", endurance: "25 sec", general_fitness: "45 sec" },
    injuryRisk: "Groin strain if the load is too heavy or range is extreme — start light and stop before groin tension",
    prehab: "Lying adductor stretch (butterfly position) 30 sec before adductor work",
  },

  // ── NECK ───────────────────────────────────────────────────────────────
  {
    name: "Neck Flexion with Band",
    muscles: ["neck"],
    equipment: ["resistance band"],
    level: ["beginner", "intermediate"],
    sets: { weight_loss: 3, muscle_gain: 3, strength: 3, endurance: 3, general_fitness: 3 },
    reps: { weight_loss: "15", muscle_gain: "15", strength: "12", endurance: "20", general_fitness: "15" },
    rest: { weight_loss: "30 sec", muscle_gain: "45 sec", strength: "60 sec", endurance: "20 sec", general_fitness: "40 sec" },
    injuryRisk: "Cervical nerve compression if loading in flexion with high force — use only light resistance bands",
    prehab: "Gentle chin tucks × 15 and cervical rotation stretches before any neck training",
  },
];

export type MuscleGroup =
  | "abs" | "lower back" | "middle back" | "lats" | "traps" | "chest"
  | "shoulders" | "biceps" | "triceps" | "forearms" | "quads" | "hamstrings"
  | "glutes" | "calves" | "abductors" | "adductors" | "neck";

export const ALL_MUSCLES: MuscleGroup[] = [
  "abs", "lower back", "middle back", "lats", "traps", "chest",
  "shoulders", "biceps", "triceps", "forearms", "quads", "hamstrings",
  "glutes", "calves", "abductors", "adductors", "neck",
];

export const ALL_EQUIPMENT = [
  "barbell", "dumbbells", "kettlebell", "cable machine", "bench",
  "squat rack", "pull-up bar", "dip bars", "resistance band",
  "leg press machine", "leg curl machine", "calf raise machine",
  "hyperextension bench", "bodyweight",
];

export const ALL_LEVELS: ExerciseLevel[] = ["any", "beginner", "intermediate", "expert"];

export const ALL_GOALS: Goal[] = [
  "weight_loss", "muscle_gain", "strength", "endurance", "general_fitness",
];

/**
 * Return a pool of exercises matching target muscles, available equipment, and level.
 */
export function filterExercises(
  muscles: string[],
  equipment: string[],
  level: ExerciseLevel,
): ExerciseDef[] {
  const normalMuscles = muscles.map((m) => m.toLowerCase());
  const normalEquip = equipment.map((e) => e.toLowerCase());
  const useAnyEquip = normalEquip.includes("full gym");

  return DB.filter((ex) => {
    const matchesMuscle = ex.muscles.some((m) => normalMuscles.includes(m));
    const matchesEquip = useAnyEquip || ex.equipment.some((eq) =>
      normalEquip.includes(eq.toLowerCase()) || eq === "bodyweight"
    );
    const matchesLevel = level === "any" || ex.level.includes(level) || ex.level.includes("any");
    return matchesMuscle && matchesEquip && matchesLevel;
  });
}

/**
 * Warm-up templates — not from the main DB, always bodyweight/mobility.
 */
export function warmUpForMuscles(muscles: string[]): ExerciseDef[] {
  const lm = muscles.map((m) => m.toLowerCase());
  const warmUps: ExerciseDef[] = [];

  const dynamicStretch: ExerciseDef = {
    name: "Dynamic Warm-Up",
    muscles: [],
    equipment: ["bodyweight"],
    level: ["beginner"],
    sets: { weight_loss: 1, muscle_gain: 1, strength: 1, endurance: 1, general_fitness: 1 },
    reps: { weight_loss: "5 min", muscle_gain: "5 min", strength: "5 min", endurance: "5 min", general_fitness: "5 min" },
    rest: { weight_loss: "—", muscle_gain: "—", strength: "—", endurance: "—", general_fitness: "—" },
    injuryRisk: "Skipping the warm-up raises injury risk significantly — never train cold",
    prehab: "Focus joint rotations on the muscles being trained: shoulders, hips, knees, ankles",
  };
  warmUps.push(dynamicStretch);

  if (lm.some((m) => ["chest", "shoulders", "triceps"].includes(m))) {
    warmUps.push({
      name: "Band Pull-Apart",
      muscles: ["shoulders"],
      equipment: ["resistance band"],
      level: ["beginner"],
      sets: { weight_loss: 2, muscle_gain: 2, strength: 2, endurance: 2, general_fitness: 2 },
      reps: { weight_loss: "15", muscle_gain: "15", strength: "15", endurance: "15", general_fitness: "15" },
      rest: { weight_loss: "—", muscle_gain: "—", strength: "—", endurance: "—", general_fitness: "—" },
      injuryRisk: "Mild shoulder strain if band is too heavy — keep light",
      prehab: "Pre-activates posterior shoulder to protect the rotator cuff during pressing",
    });
  }

  if (lm.some((m) => ["lats", "middle back", "lower back"].includes(m))) {
    warmUps.push({
      name: "Cat-Cow",
      muscles: ["lower back"],
      equipment: ["bodyweight"],
      level: ["beginner"],
      sets: { weight_loss: 1, muscle_gain: 1, strength: 1, endurance: 1, general_fitness: 1 },
      reps: { weight_loss: "10", muscle_gain: "10", strength: "10", endurance: "10", general_fitness: "10" },
      rest: { weight_loss: "—", muscle_gain: "—", strength: "—", endurance: "—", general_fitness: "—" },
      injuryRisk: "No risk at body weight — move slowly and with breath",
      prehab: "Warms up the thoracic spine and activates the erector spinae before pulling",
    });
  }

  if (lm.some((m) => ["quads", "glutes", "hamstrings"].includes(m))) {
    warmUps.push({
      name: "Banded Glute Bridge",
      muscles: ["glutes"],
      equipment: ["resistance band"],
      level: ["beginner"],
      sets: { weight_loss: 2, muscle_gain: 2, strength: 2, endurance: 2, general_fitness: 2 },
      reps: { weight_loss: "15", muscle_gain: "15", strength: "15", endurance: "15", general_fitness: "15" },
      rest: { weight_loss: "—", muscle_gain: "—", strength: "—", endurance: "—", general_fitness: "—" },
      injuryRisk: "No risk — low-load activation",
      prehab: "Activates glute medius to protect the knee during lower body work",
    });
  }

  return warmUps.slice(0, 3);
}

/**
 * Cool-down templates — always stretch-based.
 */
export function coolDownForMuscles(muscles: string[]): ExerciseDef[] {
  const lm = muscles.map((m) => m.toLowerCase());

  const coolDowns: ExerciseDef[] = [
    {
      name: "Child's Pose",
      muscles: ["lower back", "lats"],
      equipment: ["bodyweight"],
      level: ["beginner"],
      sets: { weight_loss: 1, muscle_gain: 1, strength: 1, endurance: 1, general_fitness: 1 },
      reps: { weight_loss: "60 sec", muscle_gain: "60 sec", strength: "60 sec", endurance: "60 sec", general_fitness: "60 sec" },
      rest: { weight_loss: "—", muscle_gain: "—", strength: "—", endurance: "—", general_fitness: "—" },
      injuryRisk: "Minimal — avoid if knee flexion is painful",
      prehab: "Decompresses the lumbar spine and releases lat tension after pulling or squatting",
    },
  ];

  if (lm.some((m) => ["chest", "shoulders", "biceps"].includes(m))) {
    coolDowns.push({
      name: "Doorway Chest Stretch",
      muscles: ["chest", "shoulders"],
      equipment: ["bodyweight"],
      level: ["beginner"],
      sets: { weight_loss: 1, muscle_gain: 1, strength: 1, endurance: 1, general_fitness: 1 },
      reps: { weight_loss: "30 sec each", muscle_gain: "30 sec each", strength: "30 sec each", endurance: "30 sec each", general_fitness: "30 sec each" },
      rest: { weight_loss: "—", muscle_gain: "—", strength: "—", endurance: "—", general_fitness: "—" },
      injuryRisk: "Avoid aggressive stretch if anterior shoulder is inflamed",
      prehab: "Maintains pec flexibility and prevents forward shoulder posture after pressing",
    });
  }

  if (lm.some((m) => ["quads", "hamstrings", "glutes", "lower back"].includes(m))) {
    coolDowns.push({
      name: "Lying Piriformis Stretch",
      muscles: ["glutes"],
      equipment: ["bodyweight"],
      level: ["beginner"],
      sets: { weight_loss: 1, muscle_gain: 1, strength: 1, endurance: 1, general_fitness: 1 },
      reps: { weight_loss: "45 sec each", muscle_gain: "45 sec each", strength: "45 sec each", endurance: "45 sec each", general_fitness: "45 sec each" },
      rest: { weight_loss: "—", muscle_gain: "—", strength: "—", endurance: "—", general_fitness: "—" },
      injuryRisk: "Avoid if hip replacement — check with physio",
      prehab: "Releases the deep external rotators and reduces sciatic nerve tension after lower body work",
    });
  }

  return coolDowns.slice(0, 2);
}

/**
 * Pick a random element from array.
 */
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Shuffle array in place.
 */
function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Build an ExerciseResponse object from an ExerciseDef and goal.
 */
function toExerciseResponse(ex: ExerciseDef, goal: Goal) {
  return {
    name: ex.name,
    sets: ex.sets[goal],
    reps: ex.reps[goal],
    rest: ex.rest[goal],
    injuryRisk: ex.injuryRisk,
    prehab: ex.prehab,
  };
}

/**
 * Build a complete WorkoutSession.
 * @param exerciseCount  How many main exercises to include (2–8). Default 4.
 * @param includeSuperset  Whether to append a superset block. Default true.
 */
export function buildSession(
  muscles: string[],
  equipment: string[],
  level: ExerciseLevel,
  goal: Goal,
  exerciseCount: number = 4,
  includeSuperset: boolean = true,
) {
  const clampedCount = Math.min(8, Math.max(2, Math.round(exerciseCount)));
  const pool = shuffle(filterExercises(muscles, equipment, level));

  // Fall back to bodyweight if pool is too small
  const minNeeded = clampedCount + (includeSuperset ? 2 : 0);
  if (pool.length < minNeeded) {
    const bwPool = shuffle(filterExercises(muscles, ["bodyweight"], "any"));
    pool.push(...bwPool.filter((ex) => !pool.find((p) => p.name === ex.name)));
  }

  const mainExercises = pool.slice(0, clampedCount).map((ex) => toExerciseResponse(ex, goal));

  let superset: { exerciseA: ReturnType<typeof toExerciseResponse>; exerciseB: ReturnType<typeof toExerciseResponse>; rounds: number } | null = null;
  if (includeSuperset) {
    const supersetPool = pool.slice(clampedCount);
    const exA = supersetPool[0] ?? pool[0];
    const exB = supersetPool[1] ?? pool[1 % pool.length];
    const rounds = goal === "endurance" ? 4 : goal === "strength" ? 2 : 3;
    superset = {
      exerciseA: toExerciseResponse(exA, goal),
      exerciseB: toExerciseResponse(exB, goal),
      rounds,
    };
  }

  const warmUps = warmUpForMuscles(muscles).map((ex) => toExerciseResponse(ex, goal));
  const coolDowns = coolDownForMuscles(muscles).map((ex) => toExerciseResponse(ex, goal));

  const muscleLabel = muscles.map((m) => m.charAt(0).toUpperCase() + m.slice(1)).join(" + ");
  const levelLabel = level.charAt(0).toUpperCase() + level.slice(1);

  return {
    title: `${levelLabel} ${muscleLabel} — ${goal.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}`,
    warmUp: warmUps,
    mainExercises,
    superset,
    coolDown: coolDowns,
  };
}
