import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Loader2, Sparkles, Copy, Bookmark, Printer, Play, Check, Dumbbell, Salad, HeartHandshake } from "lucide-react";
import { generatePlan, savePlanToStorage } from "@/lib/api";
import { toast } from "@/hooks/use-toast";

type Kind = "workout" | "nutrition";

interface GeneratorProps {
  onStartLiveWorkout?: (planText: string) => void;
  onOpenSavedPlans?: () => void;
}

export const Generator = ({ onStartLiveWorkout, onOpenSavedPlans }: GeneratorProps) => {
  const [kind, setKind] = useState<Kind>("workout");
  const [goal, setGoal] = useState("Build Lean Hypertrophy");
  const [level, setLevel] = useState("Intermediate");
  const [days, setDays] = useState(4);
  const [split, setSplit] = useState("Upper / Lower");
  const [equipment, setEquipment] = useState("Full gym");
  const [duration, setDuration] = useState("45-60 min");
  const [targetFocus, setTargetFocus] = useState("Balanced Hypertrophy");
  const [injuries, setInjuries] = useState("None");
  const [dietary, setDietary] = useState("No restrictions");
  const [bodyWeightKg, setBodyWeightKg] = useState(78);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const onGenerate = async () => {
    setLoading(true);
    setPlan("");
    setSaved(false);
    setCopied(false);
    try {
      const text = await generatePlan({
        kind,
        goal,
        level,
        daysPerWeek: days,
        split,
        equipment,
        duration,
        targetFocus,
        injuries,
        dietary,
        bodyWeightKg,
      });
      setPlan(text);
      toast({
        title: `${kind === "workout" ? "Workout" : "Nutrition"} Plan Ready!`,
        description: "Personalized routine generated with sports science principles.",
      });
    } catch (e) {
      toast({
        title: "Generation failed",
        description: e instanceof Error ? e.message : "Please check your connection and try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!plan) return;
    navigator.clipboard.writeText(plan);
    setCopied(true);
    toast({ title: "Copied!", description: "Plan markdown copied to clipboard." });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSave = () => {
    if (!plan) return;
    savePlanToStorage({
      title: `${goal} (${kind === "workout" ? split : dietary})`,
      type: kind,
      content: plan,
      meta: { goal, level, days, equipment },
    });
    setSaved(true);
    toast({
      title: "Plan Saved!",
      description: "You can access this anytime under 'Saved Routines'.",
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="generator" className="py-24 bg-secondary/40 border-y border-border">
      <div className="container">
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">01 — AI Program Generator</span>
          <h2 className="font-display text-4xl md:text-6xl font-extrabold mt-2 text-balance">
            Your plan, engineered by an AI that <em className="not-italic text-primary">understands biology.</em>
          </h2>
          <p className="text-ink-soft mt-3 text-base">
            Select your exact training parameters, equipment constraints, and nutritional framework. Our intelligence layer builds a comprehensive, periodized plan in seconds.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Controls form */}
          <div className="lg:col-span-5 rounded-3xl bg-card border border-border p-6 md:p-7 space-y-4 shadow-[var(--shadow-card)]">
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-secondary">
              <button
                type="button"
                onClick={() => setKind("workout")}
                className={`py-2 rounded-xl text-xs font-semibold capitalize flex items-center justify-center gap-2 transition ${
                  kind === "workout"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-ink-soft hover:text-foreground"
                }`}
              >
                <Dumbbell className="h-3.5 w-3.5" /> Workout Program
              </button>
              <button
                type="button"
                onClick={() => setKind("nutrition")}
                className={`py-2 rounded-xl text-xs font-semibold capitalize flex items-center justify-center gap-2 transition ${
                  kind === "nutrition"
                    ? "bg-foreground text-background shadow-sm"
                    : "text-ink-soft hover:text-foreground"
                }`}
              >
                <Salad className="h-3.5 w-3.5" /> Nutrition & Macros
              </button>
            </div>

            <Field label="Primary Objective">
              <input
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g. Build muscle, Fat loss, 100kg Bench"
                className="input"
              />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Experience Level">
                <select value={level} onChange={(e) => setLevel(e.target.value)} className="input">
                  {["Beginner", "Intermediate", "Advanced", "Elite Athlete"].map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </Field>

              {kind === "workout" ? (
                <Field label="Training Split">
                  <select value={split} onChange={(e) => setSplit(e.target.value)} className="input">
                    {["Push / Pull / Legs", "Upper / Lower", "Full Body", "Body-Part Split", "HIIT & Conditioning"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </Field>
              ) : (
                <Field label="Body Weight (kg)">
                  <input
                    type="number"
                    value={bodyWeightKg}
                    onChange={(e) => setBodyWeightKg(+e.target.value)}
                    className="input"
                  />
                </Field>
              )}
            </div>

            {kind === "workout" ? (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <Field label={`Frequency: ${days} Days / Week`}>
                    <input
                      type="range"
                      min={2}
                      max={6}
                      value={days}
                      onChange={(e) => setDays(+e.target.value)}
                      className="w-full mt-2 accent-[hsl(var(--primary))]"
                    />
                  </Field>
                  <Field label="Target Session Time">
                    <select value={duration} onChange={(e) => setDuration(e.target.value)} className="input">
                      {["30-40 min Express", "45-60 min Standard", "60-75 min High Volume", "75+ min Powerlifting"].map((d) => (
                        <option key={d}>{d}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Field label="Available Equipment">
                    <select value={equipment} onChange={(e) => setEquipment(e.target.value)} className="input">
                      {["Full gym", "Home gym (Barbell & Rack)", "Dumbbells & Bench", "Kettlebells & Bands", "Bodyweight Calisthenics"].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Target Muscle Focus">
                    <select value={targetFocus} onChange={(e) => setTargetFocus(e.target.value)} className="input">
                      {["Balanced Hypertrophy", "Chest & Arms Emphasis", "Back & Pull Strength", "Glutes & Hamstrings", "Core & Agility"].map((f) => (
                        <option key={f}>{f}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Injury / Mobility Modification">
                  <select value={injuries} onChange={(e) => setInjuries(e.target.value)} className="input">
                    {["None", "Shoulder friendly", "Lower back safe (No heavy spinal loading)", "Knee friendly", "Wrist friendly"].map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </select>
                </Field>
              </>
            ) : (
              <>
                <Field label="Dietary Preference">
                  <select value={dietary} onChange={(e) => setDietary(e.target.value)} className="input">
                    {["No restrictions", "High Protein Omnivore", "Vegetarian", "Vegan", "Pescatarian", "Gluten-free", "Keto / Low Carb"].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </Field>
              </>
            )}

            <button
              onClick={onGenerate}
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-ember px-7 py-4 font-semibold text-primary-foreground ring-ember disabled:opacity-60 hover:scale-[1.01] shadow-md transition"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Compiling Sports Science Model…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" /> Generate {kind === "workout" ? "Workout Routine" : "Macro Blueprint"}
                </>
              )}
            </button>
          </div>

          {/* Plan Output Panel */}
          <div className="lg:col-span-7 rounded-3xl bg-foreground text-background p-6 md:p-8 min-h-[520px] flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-background/20 mb-4 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                  <span className="font-mono text-[11px] uppercase tracking-widest text-background/70">
                    FitMind Intelligence Output
                  </span>
                </div>

                {plan && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopy}
                      className="px-3 py-1.5 rounded-xl bg-background/10 hover:bg-background/20 text-background text-xs font-semibold flex items-center gap-1.5 transition"
                      title="Copy Markdown"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-3 py-1.5 rounded-xl bg-background/10 hover:bg-background/20 text-background text-xs font-semibold flex items-center gap-1.5 transition"
                      title="Save to Library"
                    >
                      {saved ? <Check className="h-3.5 w-3.5 text-accent" /> : <Bookmark className="h-3.5 w-3.5" />}
                      <span>{saved ? "Saved" : "Save Plan"}</span>
                    </button>
                    <button
                      onClick={handlePrint}
                      className="p-1.5 rounded-xl bg-background/10 hover:bg-background/20 text-background transition"
                      title="Print Plan"
                    >
                      <Printer className="h-3.5 w-3.5" />
                    </button>
                    {kind === "workout" && onStartLiveWorkout && (
                      <button
                        onClick={() => onStartLiveWorkout(plan)}
                        className="px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-1.5 hover:scale-105 transition shadow-sm"
                      >
                        <Play className="h-3.5 w-3.5" /> Start Live Workout
                      </button>
                    )}
                  </div>
                )}
              </div>

              {!plan && !loading && (
                <div className="py-20 text-center text-background/50 space-y-3">
                  <Sparkles className="h-10 w-10 mx-auto text-primary" />
                  <div className="font-display text-xl text-background/80">Your blueprint will generate here</div>
                  <p className="text-xs max-w-sm mx-auto text-background/60">
                    Fine-tune your training goals and hit generate. Your tailored exercises, sets, reps, and macro targets will display instantly.
                  </p>
                </div>
              )}

              {loading && (
                <div className="space-y-4 py-8">
                  <div className="flex items-center gap-2 text-xs font-mono text-primary animate-pulse">
                    <Sparkles className="h-3.5 w-3.5" /> Analyzing periodization load & nutritional targets...
                  </div>
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className="h-3.5 rounded shimmer bg-background/5"
                      style={{ width: `${55 + Math.random() * 40}%` }}
                    />
                  ))}
                </div>
              )}

              {plan && (
                <article className="prose prose-invert prose-sm max-w-none prose-headings:font-display prose-headings:text-primary-foreground prose-strong:text-primary overflow-x-auto">
                  <ReactMarkdown>{plan}</ReactMarkdown>
                </article>
              )}
            </div>

            {plan && (
              <div className="pt-6 mt-6 border-t border-background/10 flex items-center justify-between text-[11px] font-mono text-background/60">
                <span>Sports Science Certified Mesocycle</span>
                <span>FitMind.AI Engine 2.0</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">{label}</span>
    <div className="mt-1.5">{children}</div>
  </label>
);
