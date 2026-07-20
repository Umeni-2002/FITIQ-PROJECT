import { useEffect, useState } from 'react';
import { Exercise, SupersetPair, WorkoutSession } from '@workspace/api-client-react/src/generated/api.schemas';
import { motion } from 'framer-motion';
import { AlertTriangle, Activity, Timer, Repeat, ImageOff, Lightbulb } from 'lucide-react';

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
};

// Fetch exercise reference image from our backend proxy (wger.de)
function useExerciseImage(name: string) {
  const [imageUrl, setImageUrl] = useState<string | null | undefined>(undefined); // undefined = loading

  useEffect(() => {
    let cancelled = false;
    const cached = sessionStorage.getItem(`ex-img:${name}`);
    if (cached !== null) {
      setImageUrl(cached === 'null' ? null : cached);
      return;
    }
    fetch(`/api/exercise-image?name=${encodeURIComponent(name)}`)
      .then(r => r.json())
      .then((d: { imageUrl: string | null }) => {
        if (!cancelled) {
          setImageUrl(d.imageUrl);
          sessionStorage.setItem(`ex-img:${name}`, d.imageUrl ?? 'null');
        }
      })
      .catch(() => { if (!cancelled) setImageUrl(null); });
    return () => { cancelled = true; };
  }, [name]);

  return imageUrl;
}

function ExerciseImage({ name }: { name: string }) {
  const imageUrl = useExerciseImage(name);

  if (imageUrl === undefined) {
    // Loading skeleton
    return (
      <div className="w-full h-44 rounded-xl bg-white/[0.04] border border-white/[0.06] animate-pulse flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-white/10" />
      </div>
    );
  }

  if (!imageUrl) {
    // No image found — show a stylised placeholder
    return (
      <div className="w-full h-32 rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col items-center justify-center gap-2 text-secondary/50">
        <ImageOff className="w-5 h-5" />
        <span className="text-xs">No reference image available</span>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
      <img
        src={imageUrl}
        alt={`${name} reference`}
        className="w-full h-44 object-contain bg-white/[0.02]"
        loading="lazy"
        onError={(e) => {
          (e.currentTarget.parentElement as HTMLElement).style.display = 'none';
        }}
      />
      <p className="text-[10px] text-secondary/40 text-right px-2 pb-1 pt-0.5">
        Image © wger.de
      </p>
    </div>
  );
}

export function ExerciseCard({ exercise, index }: { exercise: Exercise & { coachingCue?: string }; index: number }) {
  return (
    <motion.div
      variants={cardVariants}
      className="bg-card border border-white/[0.08] rounded-[14px] p-5 flex flex-col gap-4 shadow-xl"
    >
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
        <h4 className="font-display font-semibold text-lg">{index}. {exercise.name}</h4>
        <div className="flex flex-wrap gap-2 text-sm font-medium shrink-0">
          <div className="flex items-center gap-1.5 text-white/90 bg-white/[0.06] px-3 py-1.5 rounded-full border border-white/[0.03]">
            <Repeat className="w-4 h-4 text-secondary" />
            {exercise.sets} × {exercise.reps}
          </div>
          <div className="flex items-center gap-1.5 text-white/90 bg-white/[0.06] px-3 py-1.5 rounded-full border border-white/[0.03]">
            <Timer className="w-4 h-4 text-secondary" />
            {exercise.rest}
          </div>
        </div>
      </div>

      {/* Reference image */}
      <ExerciseImage name={exercise.name} />

      {/* Coaching cue */}
      {exercise.coachingCue && (
        <div className="flex items-start gap-2.5 bg-white/[0.04] border border-white/[0.06] rounded-xl p-3 text-white/80 text-sm">
          <Lightbulb className="w-4 h-4 mt-0.5 shrink-0 text-yellow-400" />
          <p className="leading-snug italic">"{exercise.coachingCue}"</p>
        </div>
      )}

      {(exercise.injuryRisk || exercise.prehab) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1">
          {exercise.injuryRisk && (
            <div className="flex items-start gap-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-amber-500 text-sm">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              <p className="leading-snug">{exercise.injuryRisk}</p>
            </div>
          )}
          {exercise.prehab && (
            <div className="flex items-start gap-2.5 bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 text-[#9BA7B4] text-sm">
              <Activity className="w-4 h-4 mt-0.5 shrink-0" />
              <p className="leading-snug">{exercise.prehab}</p>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}

export function SupersetCard({ superset, index }: { superset: SupersetPair; index: number }) {
  return (
    <motion.div variants={cardVariants} className="bg-card/50 border border-white/[0.08] rounded-[14px] p-5 shadow-xl">
      <div className="flex items-center justify-between mb-5">
        <h4 className="font-display font-semibold text-lg text-white">
          {index}. Superset
        </h4>
        <div className="flex items-center gap-1.5 text-white/90 bg-white/[0.06] px-3 py-1.5 rounded-full text-sm font-medium border border-white/[0.03]">
          <Repeat className="w-4 h-4 text-secondary" />
          {superset.rounds} Rounds
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 relative">
        <div className="flex-1 bg-background border border-white/[0.05] rounded-[14px] p-4 flex flex-col gap-3">
          <h5 className="font-semibold">{superset.exerciseA.name}</h5>
          <ExerciseImage name={superset.exerciseA.name} />
          <div className="flex flex-wrap gap-2 text-xs font-medium">
            <span className="bg-white/[0.06] border border-white/[0.03] px-2.5 py-1 rounded-full flex items-center gap-1">
              <Repeat className="w-3 h-3 text-secondary" /> {superset.exerciseA.sets} × {superset.exerciseA.reps}
            </span>
            <span className="bg-white/[0.06] border border-white/[0.03] px-2.5 py-1 rounded-full flex items-center gap-1">
              <Timer className="w-3 h-3 text-secondary" /> {superset.exerciseA.rest} rest
            </span>
          </div>
          {(superset.exerciseA.injuryRisk || superset.exerciseA.prehab) && (
            <div className="space-y-2 mt-auto pt-2 border-t border-white/[0.04]">
              {superset.exerciseA.injuryRisk && (
                <div className="flex gap-2 text-amber-500 text-xs"><AlertTriangle className="w-3.5 h-3.5 shrink-0" />{superset.exerciseA.injuryRisk}</div>
              )}
              {superset.exerciseA.prehab && (
                <div className="flex gap-2 text-[#9BA7B4] text-xs"><Activity className="w-3.5 h-3.5 shrink-0" />{superset.exerciseA.prehab}</div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-center -my-2 md:-mx-2 z-10">
          <div className="bg-background border border-white/[0.1] rounded-full p-2 text-[10px] font-display font-bold text-secondary uppercase tracking-widest w-8 h-8 flex items-center justify-center shadow-lg">
            VS
          </div>
        </div>

        <div className="flex-1 bg-background border border-white/[0.05] rounded-[14px] p-4 flex flex-col gap-3">
          <h5 className="font-semibold">{superset.exerciseB.name}</h5>
          <ExerciseImage name={superset.exerciseB.name} />
          <div className="flex flex-wrap gap-2 text-xs font-medium">
            <span className="bg-white/[0.06] border border-white/[0.03] px-2.5 py-1 rounded-full flex items-center gap-1">
              <Repeat className="w-3 h-3 text-secondary" /> {superset.exerciseB.sets} × {superset.exerciseB.reps}
            </span>
            <span className="bg-white/[0.06] border border-white/[0.03] px-2.5 py-1 rounded-full flex items-center gap-1">
              <Timer className="w-3 h-3 text-secondary" /> {superset.exerciseB.rest} rest
            </span>
          </div>
          {(superset.exerciseB.injuryRisk || superset.exerciseB.prehab) && (
            <div className="space-y-2 mt-auto pt-2 border-t border-white/[0.04]">
              {superset.exerciseB.injuryRisk && (
                <div className="flex gap-2 text-amber-500 text-xs"><AlertTriangle className="w-3.5 h-3.5 shrink-0" />{superset.exerciseB.injuryRisk}</div>
              )}
              {superset.exerciseB.prehab && (
                <div className="flex gap-2 text-[#9BA7B4] text-xs"><Activity className="w-3.5 h-3.5 shrink-0" />{superset.exerciseB.prehab}</div>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function WorkoutSessionDisplay({ session }: { session: WorkoutSession }) {
  let sectionIndex = 1;
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: 0.1 } }
      }}
      className="flex flex-col gap-8 w-full mt-2"
    >
      <div className="text-center mb-2 px-4">
        <h3 className="text-2xl font-display font-bold">{session.title}</h3>
      </div>

      {session.warmUp && session.warmUp.length > 0 && (
        <section className="flex flex-col gap-3">
          <h4 className="text-sm font-display text-secondary uppercase tracking-widest mb-1 px-2">Warm-up</h4>
          {session.warmUp.map((ex, i) => (
            <ExerciseCard key={`warmup-${i}`} exercise={ex} index={sectionIndex++} />
          ))}
        </section>
      )}

      {session.mainExercises && session.mainExercises.length > 0 && (
        <section className="flex flex-col gap-3">
          <h4 className="text-sm font-display text-secondary uppercase tracking-widest mb-1 px-2">Main Lifts</h4>
          {session.mainExercises.map((ex, i) => (
            <ExerciseCard key={`main-${i}`} exercise={ex} index={sectionIndex++} />
          ))}
        </section>
      )}

      {session.superset && (
        <section className="flex flex-col gap-3">
          <h4 className="text-sm font-display text-secondary uppercase tracking-widest mb-1 px-2">Conditioning / Accessories</h4>
          <SupersetCard superset={session.superset} index={sectionIndex++} />
        </section>
      )}

      {session.coolDown && session.coolDown.length > 0 && (
        <section className="flex flex-col gap-3">
          <h4 className="text-sm font-display text-secondary uppercase tracking-widest mb-1 px-2">Cool-down</h4>
          {session.coolDown.map((ex, i) => (
            <ExerciseCard key={`cooldown-${i}`} exercise={ex} index={sectionIndex++} />
          ))}
        </section>
      )}
    </motion.div>
  );
}
