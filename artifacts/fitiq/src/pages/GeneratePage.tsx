import React, { useState } from 'react';
import { useGetSessionOptions, useGenerateSession, getGetSessionOptionsQueryKey } from '@workspace/api-client-react';
import { SessionInput, WorkoutSession } from '@workspace/api-client-react/src/generated/api.schemas';
import { motion } from 'framer-motion';
import { WorkoutSessionDisplay } from '../components/WorkoutSessionDisplay';
import { Dumbbell, Loader2, Zap, ChevronLeft, Minus, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function GeneratePage() {
  const { data: options, isLoading: optionsLoading } = useGetSessionOptions({
    query: { queryKey: getGetSessionOptionsQueryKey() }
  });

  const generateSession = useGenerateSession();
  const { toast } = useToast();

  const [muscles, setMuscles] = useState<string[]>([]);
  const [equipment, setEquipment] = useState<string[]>([]);
  const [level, setLevel] = useState<SessionInput['level']>('intermediate');
  const [goal, setGoal] = useState<SessionInput['goal']>('muscle_gain');
  const [exerciseCount, setExerciseCount] = useState(4);
  const [includeSuperset, setIncludeSuperset] = useState(false);

  const [session, setSession] = useState<WorkoutSession | null>(null);

  const toggleMuscle = (m: string) => setMuscles(prev => prev.includes(m) ? prev.filter(x => x !== m) : [...prev, m]);
  const toggleEquipment = (e: string) => setEquipment(prev => prev.includes(e) ? prev.filter(x => x !== e) : [...prev, e]);

  const toggleFullGym = () => {
    if (!options) return;
    const allEq = options.equipment;
    if (equipment.length === allEq.length) {
      setEquipment([]);
    } else {
      setEquipment([...allEq]);
    }
  };

  const handleGenerate = () => {
    if (muscles.length === 0) {
      toast({ title: 'Select at least one muscle group', variant: 'destructive' });
      return;
    }

    generateSession.mutate({
      data: {
        muscles,
        equipment: equipment.length > 0 ? equipment : ['Bodyweight'],
        level,
        goal,
        // @ts-ignore — extended fields not in generated schema yet
        exerciseCount,
        includeSuperset,
      }
    }, {
      onSuccess: (data) => {
        setSession(data);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onError: (err) => {
        toast({ title: 'Failed to generate session', description: err.error, variant: 'destructive' });
      }
    });
  };

  if (optionsLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-secondary animate-spin" />
      </div>
    );
  }

  if (!options) return null;

  return (
    <div className="flex flex-col pb-24 w-full h-full overflow-y-auto custom-scrollbar pr-2">
      {session ? (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-6">
          <button
            onClick={() => setSession(null)}
            className="self-start text-sm font-medium text-secondary hover:text-white transition-colors flex items-center gap-1.5 bg-card border border-white/[0.08] px-4 py-2 rounded-full"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Generator
          </button>
          <WorkoutSessionDisplay session={session} />
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-10 max-w-2xl mx-auto w-full">
          <div className="space-y-2 mt-4 text-center md:text-left">
            <h1 className="text-3xl font-display font-bold tracking-tight">Session Generator</h1>
            <p className="text-secondary text-[15px]">Dial in your parameters and get a complete session instantly.</p>
          </div>

          {/* Target Muscles */}
          <section className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <h3 className="text-sm font-display text-secondary uppercase tracking-widest font-semibold">Target Muscles</h3>
              <span className="text-xs font-medium text-secondary bg-white/[0.04] px-2 py-0.5 rounded-full">{muscles.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {options.muscles.map(m => (
                <button
                  key={m}
                  onClick={() => toggleMuscle(m)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${muscles.includes(m)
                    ? 'bg-white text-black shadow-lg scale-[1.02]'
                    : 'bg-card border border-white/[0.08] text-secondary hover:text-white hover:border-white/20 hover:bg-white/[0.02]'
                    }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </section>

          {/* Equipment */}
          <section className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <h3 className="text-sm font-display text-secondary uppercase tracking-widest font-semibold">Available Equipment</h3>
              <button
                onClick={toggleFullGym}
                className="text-xs font-medium text-white flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors"
              >
                <Dumbbell className="w-3.5 h-3.5" />
                Full Gym
              </button>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {options.equipment.map(e => (
                <button
                  key={e}
                  onClick={() => toggleEquipment(e)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${equipment.includes(e)
                    ? 'bg-white text-black shadow-lg scale-[1.02]'
                    : 'bg-card border border-white/[0.08] text-secondary hover:text-white hover:border-white/20 hover:bg-white/[0.02]'
                    }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </section>

          {/* Exercise Count + Superset */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Exercise Count */}
            <div className="space-y-4">
              <h3 className="text-sm font-display text-secondary uppercase tracking-widest font-semibold px-1">Exercises</h3>
              <div className="bg-card border border-white/[0.08] rounded-[20px] p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary">How many main exercises?</span>
                  <span className="font-display font-bold text-2xl text-white tabular-nums">{exerciseCount}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setExerciseCount(c => Math.max(2, c - 1))}
                    disabled={exerciseCount <= 2}
                    className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white hover:bg-white/[0.12] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="flex-1 flex gap-1">
                    {Array.from({ length: 7 }, (_, i) => i + 2).map(n => (
                      <button
                        key={n}
                        onClick={() => setExerciseCount(n)}
                        className={`flex-1 h-1.5 rounded-full transition-all ${n <= exerciseCount ? 'bg-white' : 'bg-white/[0.12]'}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => setExerciseCount(c => Math.min(8, c + 1))}
                    disabled={exerciseCount >= 8}
                    className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white hover:bg-white/[0.12] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-secondary/60">Range: 2–8 exercises</p>
              </div>
            </div>

            {/* Superset Toggle */}
            <div className="space-y-4">
              <h3 className="text-sm font-display text-secondary uppercase tracking-widest font-semibold px-1">Superset</h3>
              <div className="bg-card border border-white/[0.08] rounded-[20px] p-5 flex flex-col gap-4 h-[calc(100%-2.5rem)]">
                <p className="text-sm text-secondary">Add a superset block at the end?</p>
                <div className="flex gap-3 mt-auto">
                  <button
                    onClick={() => setIncludeSuperset(false)}
                    className={`flex-1 py-3 rounded-[14px] text-sm font-medium transition-all ${!includeSuperset
                      ? 'bg-white/[0.08] text-white border border-white/[0.04]'
                      : 'text-secondary hover:text-white hover:bg-white/[0.02]'
                      }`}
                  >
                    No thanks
                  </button>
                  <button
                    onClick={() => setIncludeSuperset(true)}
                    className={`flex-1 py-3 rounded-[14px] text-sm font-medium transition-all ${includeSuperset
                      ? 'bg-white/[0.08] text-white border border-white/[0.04]'
                      : 'text-secondary hover:text-white hover:bg-white/[0.02]'
                      }`}
                  >
                    Yes, add it
                  </button>
                </div>
                <p className="text-xs text-secondary/60">
                  {includeSuperset
                    ? 'Two exercises alternated back-to-back with minimal rest.'
                    : 'Session will end after the main lifts + cool-down.'}
                </p>
              </div>
            </div>
          </section>

          {/* Level + Goal */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-sm font-display text-secondary uppercase tracking-widest font-semibold px-1">Experience</h3>
              <div className="flex flex-col gap-1.5 bg-card border border-white/[0.08] p-1.5 rounded-[20px] shadow-sm">
                {(options.levels as SessionInput['level'][]).map(l => (
                  <button
                    key={l}
                    onClick={() => setLevel(l)}
                    className={`px-4 py-3 rounded-[14px] text-sm font-medium transition-all text-left capitalize flex justify-between items-center ${level === l
                      ? 'bg-white/[0.08] text-white border-white/[0.04]'
                      : 'text-secondary hover:text-white hover:bg-white/[0.02]'
                      }`}
                  >
                    {l.replace('_', ' ')}
                    {level === l && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-display text-secondary uppercase tracking-widest font-semibold px-1">Primary Goal</h3>
              <div className="flex flex-col gap-1.5 bg-card border border-white/[0.08] p-1.5 rounded-[20px] shadow-sm">
                {(options.goals as SessionInput['goal'][]).map(g => (
                  <button
                    key={g}
                    onClick={() => setGoal(g)}
                    className={`px-4 py-3 rounded-[14px] text-sm font-medium transition-all text-left capitalize flex justify-between items-center ${goal === g
                      ? 'bg-white/[0.08] text-white'
                      : 'text-secondary hover:text-white hover:bg-white/[0.02]'
                      }`}
                  >
                    {g.replace('_', ' ')}
                    {goal === g && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <button
            onClick={handleGenerate}
            disabled={generateSession.isPending || muscles.length === 0}
            className="w-full mt-4 bg-white text-black font-display font-bold text-[17px] py-4 rounded-full flex items-center justify-center gap-2 hover:bg-white/90 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:hover:scale-100 disabled:active:scale-100 transition-all disabled:cursor-not-allowed shadow-xl"
          >
            {generateSession.isPending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Zap className="w-5 h-5 fill-black" />
                Generate {exerciseCount} Exercise{exerciseCount !== 1 ? 's' : ''}{includeSuperset ? ' + Superset' : ''}
              </>
            )}
          </button>
        </motion.div>
      )}
    </div>
  );
}
