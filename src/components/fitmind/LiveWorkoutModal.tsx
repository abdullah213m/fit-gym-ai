import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Play, Pause, RotateCcw, Check, Dumbbell, Timer, Flame, Award } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface LiveWorkoutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialPlanText?: string;
}

interface WorkoutExercise {
  id: string;
  name: string;
  targetSets: number;
  completedSets: number;
  weight: string;
  reps: string;
}

const DEFAULT_EXERCISES: WorkoutExercise[] = [
  { id: "1", name: "Barbell Bench Press", targetSets: 4, completedSets: 0, weight: "185 lbs", reps: "6-8" },
  { id: "2", name: "Incline DB Press", targetSets: 3, completedSets: 0, weight: "70 lbs", reps: "8-10" },
  { id: "3", name: "Standing DB Lateral Raises", targetSets: 4, completedSets: 0, weight: "25 lbs", reps: "12-15" },
  { id: "4", name: "Overhead Rope Cable Extensions", targetSets: 3, completedSets: 0, weight: "55 lbs", reps: "12-15" },
  { id: "5", name: "Dips / Push-up Finisher", targetSets: 2, completedSets: 0, weight: "Bodyweight", reps: "To Failure" },
];

export const LiveWorkoutModal = ({ open, onOpenChange }: LiveWorkoutModalProps) => {
  const [exercises, setExercises] = useState<WorkoutExercise[]>(DEFAULT_EXERCISES);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [sessionRunning, setSessionRunning] = useState(true);

  // Rest Timer State
  const [restSeconds, setRestSeconds] = useState(90);
  const [restRemaining, setRestRemaining] = useState(0);
  const [restRunning, setRestRunning] = useState(false);

  const restIntervalRef = useRef<any>(null);

  // Session timer
  useEffect(() => {
    let timer: any;
    if (open && sessionRunning) {
      timer = setInterval(() => {
        setSessionSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [open, sessionRunning]);

  // Rest countdown timer
  useEffect(() => {
    if (restRunning && restRemaining > 0) {
      restIntervalRef.current = setInterval(() => {
        setRestRemaining((r) => {
          if (r <= 1) {
            clearInterval(restIntervalRef.current);
            setRestRunning(false);
            // Play web audio chime
            playChime();
            toast({ title: "Rest Over!", description: "Time for your next set! Let's crush it! 💪" });
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    }
    return () => clearInterval(restIntervalRef.current);
  }, [restRunning, restRemaining]);

  const playChime = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.15); // A5
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch {
      // AudioContext unavailable
    }
  };

  const startRest = (duration: number) => {
    setRestRemaining(duration);
    setRestRunning(true);
  };

  const toggleSetComplete = (exId: string) => {
    setExercises((prev) =>
      prev.map((ex) => {
        if (ex.id === exId) {
          const nextCompleted = ex.completedSets < ex.targetSets ? ex.completedSets + 1 : 0;
          if (nextCompleted > ex.completedSets) {
            // Auto start rest timer
            startRest(restSeconds);
          }
          return { ...ex, completedSets: nextCompleted };
        }
        return ex;
      })
    );
  };

  const formatTime = (total: number) => {
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const totalCompletedSets = exercises.reduce((acc, e) => acc + e.completedSets, 0);
  const totalTargetSets = exercises.reduce((acc, e) => acc + e.targetSets, 0);
  const progressPercent = Math.round((totalCompletedSets / totalTargetSets) * 100) || 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card border-border p-6 rounded-3xl shadow-2xl max-h-[88vh] flex flex-col">
        <DialogHeader className="space-y-1 pb-3 border-b border-border shrink-0">
          <div className="flex items-center justify-between pr-6">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-ember text-primary-foreground">
                <Dumbbell className="h-4 w-4" />
              </span>
              <DialogTitle className="font-display text-2xl font-bold">Live Workout Tracker</DialogTitle>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 font-mono text-sm font-semibold bg-secondary px-3 py-1.5 rounded-xl">
                <Timer className="h-4 w-4 text-primary" />
                <span>{formatTime(sessionSeconds)}</span>
              </div>
              <button
                onClick={() => setSessionRunning(!sessionRunning)}
                className="p-1.5 rounded-lg border border-border hover:bg-secondary text-ink-soft transition"
              >
                {sessionRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
          <DialogDescription className="text-xs text-ink-soft">
            Log your sets live at the gym. Completing a set automatically activates your rest timer.
          </DialogDescription>
        </DialogHeader>

        {/* Progress Bar & Stats */}
        <div className="py-2 space-y-2 shrink-0">
          <div className="flex justify-between text-xs font-mono text-ink-soft">
            <span>Volume Progress: {totalCompletedSets}/{totalTargetSets} Sets</span>
            <span className="font-semibold text-primary">{progressPercent}% Completed</span>
          </div>
          <div className="w-full bg-secondary h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-ember h-full transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Rest Timer Banner */}
        <div className="p-3.5 rounded-2xl bg-foreground text-background flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${restRunning ? "bg-primary text-primary-foreground animate-pulse" : "bg-background/20"}`}>
              <Flame className="h-4 w-4" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-background/70">Rest Interval</div>
              <div className="font-display text-xl font-bold">
                {restRunning ? `${restRemaining}s remaining` : `Ready (${restSeconds}s preset)`}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {[45, 60, 90, 120].map((t) => (
              <button
                key={t}
                onClick={() => {
                  setRestSeconds(t);
                  startRest(t);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition ${
                  restRunning && restRemaining === t
                    ? "bg-primary text-primary-foreground"
                    : "bg-background/10 hover:bg-background/20 text-background"
                }`}
              >
                {t}s
              </button>
            ))}
            {restRunning && (
              <button
                onClick={() => {
                  setRestRunning(false);
                  setRestRemaining(0);
                }}
                className="p-1.5 rounded-lg bg-background/20 hover:bg-background/30 text-background"
                title="Cancel Rest Timer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Exercise Checklist */}
        <div className="flex-1 overflow-y-auto space-y-2 py-2 pr-1">
          {exercises.map((ex) => {
            const isCompleted = ex.completedSets >= ex.targetSets;
            return (
              <div
                key={ex.id}
                className={`p-3.5 rounded-2xl border transition-all ${
                  isCompleted
                    ? "bg-accent/10 border-accent/40"
                    : "bg-card border-border hover:border-primary/50"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="font-display font-bold text-sm text-foreground flex items-center gap-2">
                      {ex.name}
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-accent bg-accent/20 px-2 py-0.5 rounded-full">
                          <Check className="h-3 w-3" /> Done
                        </span>
                      )}
                    </h4>
                    <div className="font-mono text-xs text-ink-soft mt-0.5">
                      Target: {ex.targetSets} Sets × {ex.reps} reps | Weight: {ex.weight}
                    </div>
                  </div>

                  {/* Set Clicker Bubbles */}
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: ex.targetSets }).map((_, idx) => {
                      const filled = idx < ex.completedSets;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => toggleSetComplete(ex.id)}
                          className={`w-8 h-8 rounded-xl font-mono text-xs font-bold transition flex items-center justify-center ${
                            filled
                              ? "bg-primary text-primary-foreground shadow-sm scale-105"
                              : "border border-border bg-secondary hover:border-primary text-ink-soft"
                          }`}
                        >
                          {filled ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-border flex items-center justify-between shrink-0">
          <button
            onClick={() => {
              setExercises(DEFAULT_EXERCISES.map((e) => ({ ...e, completedSets: 0 })));
              setSessionSeconds(0);
              toast({ title: "Workout Reset", description: "All sets cleared for a fresh session." });
            }}
            className="text-xs font-mono text-ink-soft hover:text-foreground flex items-center gap-1"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Session
          </button>
          <button
            onClick={() => {
              toast({
                title: "Workout Finished! 🎉",
                description: `Great job! You crushed ${totalCompletedSets} sets in ${formatTime(sessionSeconds)}!`,
              });
              onOpenChange(false);
            }}
            className="px-6 py-2.5 rounded-full text-sm font-semibold bg-ember text-primary-foreground hover:scale-105 shadow-sm transition flex items-center gap-1.5"
          >
            <Award className="h-4 w-4" /> Finish & Log Workout
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
