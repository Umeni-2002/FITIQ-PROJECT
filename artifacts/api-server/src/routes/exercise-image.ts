import { Router } from "express";

const router = Router();

const BASE_URL =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises";

function gifUrl(id: string) {
  return `${BASE_URL}/${id}/0.jpg`;
}

// Curated static map — exact IDs from yuhonas/free-exercise-db
// Image URL: BASE_URL/{id}/0.jpg
const STATIC_MAP: Record<string, string> = {
  // ── CHEST ──────────────────────────────────────────────────────────────────
  "Barbell Bench Press":    gifUrl("Barbell_Bench_Press_-_Medium_Grip"),
  "Dumbbell Bench Press":   gifUrl("Dumbbell_Bench_Press"),
  "Push-Up":                gifUrl("Decline_Push-Up"),
  "Incline Dumbbell Press": gifUrl("Incline_Dumbbell_Press"),
  "Cable Fly":              gifUrl("Flat_Bench_Cable_Flyes"),
  "Dip":                    gifUrl("Dips_-_Chest_Version"),

  // ── BACK ───────────────────────────────────────────────────────────────────
  "Pull-Up":      gifUrl("Pullups"),
  "Barbell Row":  gifUrl("Bent_Over_Barbell_Row"),
  "Dumbbell Row": gifUrl("Dumbbell_Incline_Row"),
  "Cable Row":    gifUrl("Seated_Cable_Rows"),
  "Lat Pulldown": gifUrl("Wide-Grip_Lat_Pulldown"),
  "Face Pull":    gifUrl("Face_Pull"),
  "Deadlift":     gifUrl("Barbell_Deadlift"),

  // ── SHOULDERS ──────────────────────────────────────────────────────────────
  "Overhead Press": gifUrl("Barbell_Shoulder_Press"),
  "Lateral Raise":  gifUrl("Side_Lateral_Raise"),
  "Front Raise":    gifUrl("Front_Dumbbell_Raise"),
  "Arnold Press":   gifUrl("Arnold_Dumbbell_Press"),

  // ── ARMS ───────────────────────────────────────────────────────────────────
  "Bicep Curl":            gifUrl("Barbell_Curl"),
  "Hammer Curl":           gifUrl("Alternate_Hammer_Curl"),
  "Preacher Curl":         gifUrl("Preacher_Curl"),
  "Tricep Dip":            gifUrl("Bench_Dips"),
  "Skull Crusher":         gifUrl("EZ-Bar_Skullcrusher"),
  "Cable Tricep Pushdown": gifUrl("Triceps_Pushdown_-_Rope_Attachment"),

  // ── LEGS ───────────────────────────────────────────────────────────────────
  "Squat":                 gifUrl("Barbell_Squat"),
  "Romanian Deadlift":     gifUrl("Romanian_Deadlift"),
  "Leg Press":             gifUrl("Leg_Press"),
  "Leg Curl":              gifUrl("Lying_Leg_Curls"),
  "Leg Extension":         gifUrl("Leg_Extensions"),
  "Calf Raise":            gifUrl("Seated_Calf_Raise"),
  "Lunges":                gifUrl("Dumbbell_Lunges"),
  "Bulgarian Split Squat": gifUrl("Split_Squat_with_Dumbbells"),

  // ── CORE ───────────────────────────────────────────────────────────────────
  "Plank":            gifUrl("Plank"),
  "Crunch":           gifUrl("Crunches"),
  "Russian Twist":    gifUrl("Russian_Twist"),
  "Hanging Leg Raise":gifUrl("Hanging_Leg_Raise"),
  "Hyperextensions":  gifUrl("Hyperextensions_Back_Extensions"),

  // ── WARM-UP ────────────────────────────────────────────────────────────────
  "Dynamic Warm-Up":   gifUrl("Jumping_Jacks"),
  "Band Pull-Apart":   gifUrl("Band_Pull_Apart"),
  "Cat-Cow":           gifUrl("Cat_Stretch"),
  "Banded Glute Bridge": gifUrl("Barbell_Glute_Bridge"),

  // ── COOL-DOWN ──────────────────────────────────────────────────────────────
  "Child's Pose":             gifUrl("Seated_Head_to_Knee"),
  "Doorway Chest Stretch":    gifUrl("Chest_And_Front_Of_Shoulder_Stretch"),
  "Lying Piriformis Stretch": gifUrl("Lying_Leg_Curls"),
  "Standing Calf Stretch":    gifUrl("Standing_Calf_Raise"),
};

// ── Fuzzy fallback against the free-exercise-db ──────────────────────────────

interface ExerciseEntry { id: string; name: string }

let dbCache: ExerciseEntry[] | null = null;

async function getDb(): Promise<ExerciseEntry[]> {
  if (dbCache) return dbCache;
  try {
    const res = await fetch(
      "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json",
      { signal: AbortSignal.timeout(10_000) },
    );
    if (!res.ok) return [];
    dbCache = (await res.json()) as ExerciseEntry[];
  } catch {
    dbCache = [];
  }
  return dbCache ?? [];
}

function words(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function similarity(a: string, b: string): number {
  const wa = new Set(words(a));
  const wb = new Set(words(b));
  let hits = 0;
  for (const w of wa) if (wb.has(w)) hits++;
  return hits / Math.max(wa.size, wb.size);
}

const fallbackCache = new Map<string, string | null>();

async function fuzzySearch(name: string): Promise<string | null> {
  const key = name.toLowerCase();
  if (fallbackCache.has(key)) return fallbackCache.get(key)!;

  const db = await getDb();
  let best: ExerciseEntry | null = null;
  let bestScore = 0;

  for (const ex of db) {
    const s = similarity(name, ex.name);
    if (s > bestScore) { bestScore = s; best = ex; }
  }

  const url = best && bestScore >= 0.4 ? gifUrl(best.id) : null;
  fallbackCache.set(key, url);
  return url;
}

// ── Route ─────────────────────────────────────────────────────────────────────

router.get("/exercise-image", async (req, res) => {
  const name = typeof req.query.name === "string" ? req.query.name.trim() : "";
  if (!name) {
    res.status(400).json({ error: "name query param is required" });
    return;
  }

  // 1. Static map — instant, no network
  if (STATIC_MAP[name]) {
    res.json({ imageUrl: STATIC_MAP[name] });
    return;
  }

  // 2. Fuzzy search against free-exercise-db (cached after first fetch)
  const imageUrl = await fuzzySearch(name);
  res.json({ imageUrl });
});

export default router;
