import { useState } from "react";
import { EXERCISE_DATABASE, type ExerciseInfo } from "@/lib/fitness-engine";
import { Dumbbell, Search, CheckCircle, AlertTriangle, Sparkles, Flame, Shield, ArrowRight } from "lucide-react";

type MuscleCategory = "all" | "arms" | "abs" | "legs" | "chest" | "back" | "shoulders";

export const ExerciseFinder = () => {
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleCategory>("all");
  const [search, setSearch] = useState("");
  const [selectedExercise, setSelectedExercise] = useState<ExerciseInfo>(EXERCISE_DATABASE[0]);

  const categories = [
    { id: "all", label: "All Muscles", icon: Sparkles },
    { id: "arms", label: "🦾 Hands & Arms", icon: Dumbbell },
    { id: "abs", label: "🔥 Abs & Core", icon: Flame },
    { id: "legs", label: "🦵 Legs & Glutes", icon: Shield },
    { id: "chest", label: "🛡️ Chest & Pecs", icon: Dumbbell },
    { id: "back", label: "🦅 Back & Lats", icon: Dumbbell },
    { id: "shoulders", label: "⚡ Shoulders", icon: Dumbbell },
  ];

  const filtered = EXERCISE_DATABASE.filter((ex) => {
    const matchesCategory = selectedMuscle === "all" || ex.muscleGroup === selectedMuscle;
    const term = search.toLowerCase().trim();
    if (!term) return matchesCategory;

    // Support flexible search terms like "hand", "abs", "legs", "quad", "bicep"
    const matchesTerm =
      ex.name.toLowerCase().includes(term) ||
      ex.primaryMuscle.toLowerCase().includes(term) ||
      ex.secondaryMuscles.some((m) => m.toLowerCase().includes(term)) ||
      ex.muscleGroup.toLowerCase().includes(term) ||
      (term === "hand" && ex.muscleGroup === "arms") ||
      (term === "hands" && ex.muscleGroup === "arms") ||
      (term === "leg" && ex.muscleGroup === "legs") ||
      (term === "ab" && ex.muscleGroup === "abs");

    return matchesCategory && matchesTerm;
  });

  return (
    <section id="exercises" className="py-24 bg-background border-b border-border">
      <div className="container">
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">02 — Exercise Directory & Form Cues</span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-2 text-balance">
            Target any muscle. <em className="not-italic text-primary">Master every lift.</em>
          </h2>
          <p className="text-ink-soft mt-3 text-base">
            Select hands & arms, abs, legs, chest, or back to find optimal biomechanical exercises with exact sets, reps, and cues to avoid injury.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setSelectedMuscle(id as MuscleCategory)}
                className={`py-2 px-4 rounded-xl text-xs font-semibold transition ${
                  selectedMuscle === id
                    ? "bg-foreground text-background shadow-sm"
                    : "border border-border bg-card hover:bg-secondary text-ink-soft"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-ink-soft" />
            <input
              type="text"
              placeholder="Search exercise or muscle (e.g. hand, abs, legs, bicep, squat)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-10 py-2.5 text-xs"
            />
          </div>
        </div>

        {/* Exercise Grid & Inspector */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* List of exercises */}
          <div className="lg:col-span-6 space-y-3 max-h-[600px] overflow-y-auto pr-2">
            {filtered.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-secondary/50 text-ink-soft text-sm">
                No exercises found matching "{search}". Try searching "hand", "abs", or "legs".
              </div>
            ) : (
              filtered.map((ex) => (
                <div
                  key={ex.id}
                  onClick={() => setSelectedExercise(ex)}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition ${
                    selectedExercise?.id === ex.id
                      ? "border-primary bg-primary/10 shadow-md"
                      : "border-border bg-card hover:bg-secondary"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-primary/20 text-primary">
                          {ex.muscleGroup.toUpperCase()}
                        </span>
                        <span className="font-mono text-[10px] text-ink-soft">
                          {ex.difficulty} · {ex.equipment}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-base text-foreground mt-1">{ex.name}</h3>
                      <div className="text-xs text-ink-soft mt-0.5">
                        <strong className="text-foreground">Target:</strong> {ex.primaryMuscle}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-primary font-bold">{ex.setsAndReps.split("@")[0]}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Detailed Exercise Inspector Card */}
          <div className="lg:col-span-6 bg-foreground text-background rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl sticky top-24">
            {selectedExercise ? (
              <>
                <div className="border-b border-background/20 pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-primary mb-1">
                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <span>{selectedExercise.muscleGroup.toUpperCase()} TARGET GUIDE</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold text-primary-foreground">
                    {selectedExercise.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-background/70 font-mono">
                    <span>Equip: {selectedExercise.equipment}</span>
                    <span>·</span>
                    <span>Level: {selectedExercise.difficulty}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-background/10 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-background/60">
                    Prescribed Dosage (Sets & Reps)
                  </div>
                  <div className="font-display text-xl font-bold text-primary">
                    {selectedExercise.setsAndReps}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-background/80">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>Biomechanical Form Cues (Do This)</span>
                  </div>
                  <ul className="space-y-1.5 pl-2">
                    {selectedExercise.cues.map((cue, i) => (
                      <li key={i} className="text-xs text-background/80 flex items-start gap-2">
                        <span className="text-primary font-bold shrink-0">•</span>
                        <span>{cue}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Common Mistakes to Avoid</span>
                  </div>
                  <ul className="space-y-1.5 pl-2">
                    {selectedExercise.mistakes.map((m, i) => (
                      <li key={i} className="text-xs text-background/70 flex items-start gap-2">
                        <span className="text-destructive font-bold shrink-0">✕</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-background/20 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-background/60">
                    Secondary: {selectedExercise.secondaryMuscles.join(", ")}
                  </span>
                  <a
                    href="#chat"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Ask coach about this lift →
                  </a>
                </div>
              </>
            ) : (
              <div className="py-20 text-center text-background/60 text-sm">
                Select an exercise to inspect form cues and sets/reps
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
