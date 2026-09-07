import { useState, useEffect, useRef } from "react";
import { Dumbbell, Flame, Scale, Timer, Play, Pause, RotateCcw, ArrowRight, Zap, Info } from "lucide-react";

type ToolTab = "1rm" | "tdee" | "plates" | "timer";

export const GymTools = () => {
  const [activeTab, setActiveTab] = useState<ToolTab>("1rm");

  return (
    <section id="tools" className="py-24 bg-secondary/30 border-y border-border relative overflow-hidden">
      <div className="container">
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">03 — Gym Utility Suite</span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-2 text-balance">
            Precision tools for <em className="not-italic text-primary">serious lifters.</em>
          </h2>
          <p className="text-ink-soft mt-3 text-base">
            No guesswork in the gym. Calculate your 1RM strength standards, dial in exact macro targets, load your barbell plates, and time your recovery intervals.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-card border border-border max-w-2xl mb-8 shadow-sm">
          {[
            { id: "1rm", label: "1RM & Strength Standards", icon: Dumbbell },
            { id: "tdee", label: "TDEE & Macro Calculator", icon: Flame },
            { id: "plates", label: "Barbell Plate Math", icon: Scale },
            { id: "timer", label: "Rest Interval Stopwatch", icon: Timer },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as ToolTab)}
              className={`flex-1 min-w-[140px] py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition ${
                activeTab === id
                  ? "bg-foreground text-background shadow-sm"
                  : "text-ink-soft hover:text-foreground hover:bg-secondary"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Tool Component Card */}
        <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-[var(--shadow-card)]">
          {activeTab === "1rm" && <OneRepMaxCalculator />}
          {activeTab === "tdee" && <TDEECalculator />}
          {activeTab === "plates" && <BarbellPlateCalculator />}
          {activeTab === "timer" && <RestIntervalTimer />}
        </div>
      </div>
    </section>
  );
};

/* ---------------- 1. One Rep Max Calculator ---------------- */
const OneRepMaxCalculator = () => {
  const [weight, setWeight] = useState<number>(205);
  const [reps, setReps] = useState<number>(5);
  const [unit, setUnit] = useState<"lbs" | "kg">("lbs");

  // Epley formula: w * (1 + r / 30)
  // Brzycki formula: w * (36 / (37 - r))
  const epley = Math.round(weight * (1 + reps / 30));
  const brzycki = Math.round(weight * (36 / (37 - Math.min(reps, 36))));
  const estimated1RM = Math.round((epley + brzycki) / 2);

  const percentages = [
    { pct: 95, reps: "1-2 reps (Max Effort)" },
    { pct: 90, reps: "3-4 reps (Heavy Strength)" },
    { pct: 85, reps: "5-6 reps (Hypertrophic Strength)" },
    { pct: 80, reps: "7-8 reps (Classic Hypertrophy)" },
    { pct: 75, reps: "9-10 reps (Volume Block)" },
    { pct: 70, reps: "11-12 reps (Metabolic / Endurance)" },
  ];

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 space-y-5">
        <h3 className="font-display text-2xl font-bold">Calculate Your 1-Rep Max</h3>
        <p className="text-xs text-ink-soft">
          Estimate your single-rep theoretical limit using validated powerlifting algorithms without risking injury testing maxes.
        </p>

        <div className="space-y-4">
          <div className="flex gap-2 p-1 rounded-xl bg-secondary w-fit">
            <button
              onClick={() => setUnit("lbs")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold ${unit === "lbs" ? "bg-foreground text-background" : "text-ink-soft"}`}
            >
              LBS
            </button>
            <button
              onClick={() => setUnit("kg")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold ${unit === "kg" ? "bg-foreground text-background" : "text-ink-soft"}`}
            >
              KG
            </button>
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-ink-soft block mb-1.5">
              Weight Lifted ({unit})
            </label>
            <input
              type="number"
              value={weight || ""}
              onChange={(e) => setWeight(+e.target.value)}
              className="input text-lg font-mono font-bold"
              min={1}
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono uppercase tracking-wider text-ink-soft mb-1.5">
              <span>Repetitions Performed: {reps}</span>
            </div>
            <input
              type="range"
              min={1}
              max={15}
              value={reps}
              onChange={(e) => setReps(+e.target.value)}
              className="w-full accent-[hsl(var(--primary))]"
            />
            <div className="flex justify-between text-[10px] font-mono text-ink-soft mt-1">
              <span>1 rep</span>
              <span>8 reps</span>
              <span>15 reps</span>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-secondary/60 border border-border">
          <div className="text-[11px] font-mono uppercase text-ink-soft">Estimated 1RM Range</div>
          <div className="font-display text-4xl font-extrabold text-primary mt-1">
            {estimated1RM} <span className="text-lg font-normal text-foreground">{unit}</span>
          </div>
          <div className="text-[11px] text-ink-soft mt-1">
            Epley: {epley} {unit} · Brzycki: {brzycki} {unit}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 bg-foreground text-background rounded-2xl p-6">
        <div className="flex items-center justify-between pb-3 border-b border-background/20 mb-4">
          <div className="font-display font-bold text-lg text-primary-foreground">Training Load Percentages</div>
          <div className="font-mono text-xs text-background/60">Based on {estimated1RM} {unit} 1RM</div>
        </div>

        <div className="space-y-2">
          {percentages.map(({ pct, reps }) => {
            const load = Math.round((estimated1RM * pct) / 100);
            return (
              <div key={pct} className="flex items-center justify-between p-2.5 rounded-xl bg-background/10 hover:bg-background/15 transition">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded bg-primary/20">{pct}%</span>
                  <span className="text-xs text-background/80">{reps}</span>
                </div>
                <div className="font-mono text-sm font-bold text-background">
                  {load} {unit}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 2. TDEE & Macro Calculator ---------------- */
const TDEECalculator = () => {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState<number>(26);
  const [weightKg, setWeightKg] = useState<number>(78);
  const [heightCm, setHeightCm] = useState<number>(178);
  const [activity, setActivity] = useState<number>(1.55); // moderate exercise 3-5 days
  const [goal, setGoal] = useState<"cut" | "maintain" | "bulk">("cut");

  // Mifflin - St Jeor Equation
  const bmr =
    gender === "male"
      ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
      : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;

  const tdee = Math.round(bmr * activity);

  let targetCals = tdee;
  if (goal === "cut") targetCals = Math.round(tdee - 500);
  if (goal === "bulk") targetCals = Math.round(tdee + 350);

  // Macros calculation
  const proteinGrams = Math.round(weightKg * 2.2); // 2.2g/kg
  const fatGrams = Math.round((targetCals * 0.25) / 9); // 25% fats
  const carbGrams = Math.max(0, Math.round((targetCals - (proteinGrams * 4 + fatGrams * 9)) / 4));

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-4">
        <h3 className="font-display text-2xl font-bold">TDEE & Calorie / Macro Planner</h3>
        <p className="text-xs text-ink-soft">
          Calculates your Basal Metabolic Rate and Total Daily Energy Expenditure using the clinical Mifflin-St Jeor formula.
        </p>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-mono uppercase text-ink-soft block mb-1">Biological Sex</label>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-secondary">
              <button
                type="button"
                onClick={() => setGender("male")}
                className={`py-1.5 rounded-lg text-xs font-semibold capitalize ${gender === "male" ? "bg-foreground text-background" : "text-ink-soft"}`}
              >
                Male
              </button>
              <button
                type="button"
                onClick={() => setGender("female")}
                className={`py-1.5 rounded-lg text-xs font-semibold capitalize ${gender === "female" ? "bg-foreground text-background" : "text-ink-soft"}`}
              >
                Female
              </button>
            </div>
          </div>
          <div>
            <label className="text-xs font-mono uppercase text-ink-soft block mb-1">Age (Years)</label>
            <input type="number" value={age} onChange={(e) => setAge(+e.target.value)} className="input py-2 text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-mono uppercase text-ink-soft block mb-1">Weight (kg)</label>
            <input type="number" value={weightKg} onChange={(e) => setWeightKg(+e.target.value)} className="input py-2 text-sm" />
          </div>
          <div>
            <label className="text-xs font-mono uppercase text-ink-soft block mb-1">Height (cm)</label>
            <input type="number" value={heightCm} onChange={(e) => setHeightCm(+e.target.value)} className="input py-2 text-sm" />
          </div>
        </div>

        <div>
          <label className="text-xs font-mono uppercase text-ink-soft block mb-1">Activity Level</label>
          <select value={activity} onChange={(e) => setActivity(+e.target.value)} className="input py-2 text-xs">
            <option value={1.2}>Sedentary (Desk job, minimal exercise)</option>
            <option value={1.375}>Light Active (1-3 gym workouts/week)</option>
            <option value={1.55}>Moderately Active (3-5 intense lifting sessions/week)</option>
            <option value={1.725}>Very Active (6-7 days heavy training)</option>
            <option value={1.9}>Athlete / Physical Job + 2x Daily Training</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-mono uppercase text-ink-soft block mb-1">Target Strategy</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "cut", label: "Fat Loss (-500)" },
              { id: "maintain", label: "Maintain" },
              { id: "bulk", label: "Clean Bulk (+350)" },
            ].map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGoal(g.id as any)}
                className={`py-2 px-1 rounded-xl text-xs font-semibold transition ${
                  goal === g.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border bg-card hover:bg-secondary text-ink-soft"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 bg-foreground text-background rounded-2xl p-6 space-y-5">
        <div className="grid grid-cols-2 gap-4 pb-4 border-b border-background/20">
          <div>
            <div className="text-[10px] font-mono uppercase text-background/60">Basal Metabolic Rate</div>
            <div className="font-display text-2xl font-bold">{Math.round(bmr)} kcal</div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-background/60">Daily Maintenance (TDEE)</div>
            <div className="font-display text-2xl font-bold">{tdee} kcal</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-background/10 text-center">
          <div className="text-xs font-mono uppercase tracking-wider text-primary">Target Daily Caloric Intake</div>
          <div className="font-display text-5xl font-extrabold text-primary-foreground mt-1">
            {targetCals} <span className="text-lg font-normal text-background/70">kcal/day</span>
          </div>
        </div>

        {/* Macros Breakdown */}
        <div className="space-y-3">
          <div className="text-xs font-mono uppercase text-background/70 tracking-wider">Optimal Macro Targets</div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-xl bg-background/10">
              <div className="font-display text-2xl font-bold text-primary">{proteinGrams}g</div>
              <div className="text-[11px] text-background/70 mt-0.5">Protein (4 kcal/g)</div>
            </div>
            <div className="p-3 rounded-xl bg-background/10">
              <div className="font-display text-2xl font-bold text-accent">{carbGrams}g</div>
              <div className="text-[11px] text-background/70 mt-0.5">Carbs (4 kcal/g)</div>
            </div>
            <div className="p-3 rounded-xl bg-background/10">
              <div className="font-display text-2xl font-bold text-background">{fatGrams}g</div>
              <div className="text-[11px] text-background/70 mt-0.5">Fats (9 kcal/g)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 3. Barbell Plate Math Calculator ---------------- */
const BarbellPlateCalculator = () => {
  const [totalWeight, setTotalWeight] = useState<number>(225);
  const [barWeight, setBarWeight] = useState<number>(45); // 45 lbs or 20 kg
  const [unit, setUnit] = useState<"lbs" | "kg">("lbs");

  const weightPerSide = Math.max(0, (totalWeight - barWeight) / 2);

  // Available Olympic plates (lbs)
  const availablePlatesLbs = [45, 35, 25, 10, 5, 2.5];
  const availablePlatesKg = [25, 20, 15, 10, 5, 2.5, 1.25];

  const platesToUse = unit === "lbs" ? availablePlatesLbs : availablePlatesKg;

  let remaining = weightPerSide;
  const plateCount: { plate: number; count: number }[] = [];

  for (const p of platesToUse) {
    if (remaining >= p) {
      const count = Math.floor(remaining / p);
      plateCount.push({ plate: p, count });
      remaining = Math.round((remaining - count * p) * 100) / 100;
    }
  }

  const plateColors: Record<number, string> = {
    45: "bg-blue-600 text-white h-24",
    35: "bg-amber-500 text-black h-20",
    25: "bg-emerald-600 text-white h-18",
    10: "bg-neutral-800 text-white border border-neutral-600 h-16",
    5: "bg-neutral-600 text-white h-12",
    2.5: "bg-neutral-400 text-black h-10",
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 space-y-4">
        <h3 className="font-display text-2xl font-bold">Barbell Plate Loader</h3>
        <p className="text-xs text-ink-soft">
          Never do gym math in your head again. Enter your target working weight and get the exact plate layout per side.
        </p>

        <div className="flex gap-2 p-1 rounded-xl bg-secondary w-fit">
          <button
            onClick={() => {
              setUnit("lbs");
              setBarWeight(45);
              setTotalWeight(225);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold ${unit === "lbs" ? "bg-foreground text-background" : "text-ink-soft"}`}
          >
            LBS (45lb Bar)
          </button>
          <button
            onClick={() => {
              setUnit("kg");
              setBarWeight(20);
              setTotalWeight(100);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold ${unit === "kg" ? "bg-foreground text-background" : "text-ink-soft"}`}
          >
            KG (20kg Bar)
          </button>
        </div>

        <div>
          <label className="text-xs font-mono uppercase text-ink-soft block mb-1.5">
            Total Target Weight ({unit})
          </label>
          <input
            type="number"
            value={totalWeight}
            onChange={(e) => setTotalWeight(+e.target.value)}
            className="input text-xl font-mono font-bold"
            step={unit === "lbs" ? 5 : 2.5}
            min={barWeight}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(unit === "lbs" ? [135, 185, 225, 275, 315, 405] : [60, 80, 100, 120, 140, 180]).map((preset) => (
            <button
              key={preset}
              onClick={() => setTotalWeight(preset)}
              className="px-3 py-1.5 rounded-xl border border-border bg-secondary hover:border-primary text-xs font-mono font-semibold transition"
            >
              {preset} {unit}
            </button>
          ))}
        </div>

        <div className="p-4 rounded-2xl bg-secondary/60 border border-border">
          <div className="text-[11px] font-mono uppercase text-ink-soft">Weight Per Side (Excluding Bar)</div>
          <div className="font-display text-3xl font-extrabold text-foreground mt-1">
            {weightPerSide} <span className="text-sm font-normal text-ink-soft">{unit} / side</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 bg-foreground text-background rounded-2xl p-6 flex flex-col justify-between min-h-[300px]">
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-background/20 mb-4">
            <div className="font-display font-bold text-lg text-primary-foreground">Plates Per Side</div>
            <div className="font-mono text-xs text-background/60">Olympic Sleeves</div>
          </div>

          <div className="space-y-2">
            {plateCount.length === 0 ? (
              <div className="text-sm text-background/60 py-6 text-center">Empty Barbell ({barWeight} {unit})</div>
            ) : (
              plateCount.map(({ plate, count }) => (
                <div key={plate} className="flex items-center justify-between p-3 rounded-xl bg-background/10">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-primary text-primary-foreground font-mono font-bold text-sm grid place-items-center">
                      ×{count}
                    </span>
                    <span className="font-display font-bold text-base text-background">
                      {plate} {unit} Olympic Plate
                    </span>
                  </div>
                  <span className="font-mono text-xs text-background/70">
                    +{plate * count * 2} {unit} total
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Visual Barbell Loading Preview */}
        <div className="pt-6 border-t border-background/20">
          <div className="text-[11px] font-mono text-background/60 uppercase mb-3">Visual Sleeve Loading</div>
          <div className="h-20 bg-background/5 rounded-xl flex items-center px-4 gap-1.5 overflow-x-auto border border-background/10">
            {/* Barbell collar */}
            <div className="w-4 h-16 bg-neutral-400 rounded-sm shrink-0 shadow" title="Barbell Collar" />
            {/* Plates */}
            {plateCount.flatMap(({ plate, count }) =>
              Array.from({ length: count }).map((_, i) => (
                <div
                  key={`${plate}-${i}`}
                  className={`w-5 rounded-md shrink-0 flex items-center justify-center font-mono text-[9px] font-bold shadow-md ${
                    plateColors[plate] || "bg-neutral-500 text-white h-14"
                  }`}
                  title={`${plate} ${unit}`}
                >
                  {plate}
                </div>
              ))
            )}
            {/* Barbell sleeve end */}
            <div className="h-4 flex-1 bg-neutral-500 rounded-r min-w-[40px]" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 4. Rest Interval & HIIT Stopwatch ---------------- */
const RestIntervalTimer = () => {
  const [duration, setDuration] = useState<number>(90);
  const [remaining, setRemaining] = useState<number>(90);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (isRunning && remaining > 0) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            playBeep();
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, remaining]);

  const playBeep = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    } catch {}
  };

  const handleSetTime = (secs: number) => {
    setIsRunning(false);
    setDuration(secs);
    setRemaining(secs);
  };

  const progress = duration > 0 ? ((duration - remaining) / duration) * 100 : 0;
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const formatted = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6 space-y-5">
        <h3 className="font-display text-2xl font-bold">Inter-Set Rest & HIIT Timer</h3>
        <p className="text-xs text-ink-soft">
          Optimal rest intervals drive maximum neural recovery and ATP replenishment. 2-3 mins for heavy compounds, 60-90s for isolation accessories.
        </p>

        <div className="space-y-2">
          <label className="text-xs font-mono uppercase text-ink-soft block">Quick Presets</label>
          <div className="grid grid-cols-5 gap-2">
            {[30, 60, 90, 120, 180].map((t) => (
              <button
                key={t}
                onClick={() => handleSetTime(t)}
                className={`py-2 rounded-xl text-xs font-mono font-semibold transition ${
                  duration === t && !isRunning
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border bg-secondary hover:border-primary text-ink-soft"
                }`}
              >
                {t >= 60 ? `${t / 60}m` : `${t}s`}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`flex-1 py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-sm transition ${
              isRunning
                ? "bg-secondary text-foreground hover:bg-secondary/80"
                : "bg-ember text-primary-foreground hover:scale-[1.02]"
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4" /> Pause Rest
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> Start Rest Timer
              </>
            )}
          </button>
          <button
            onClick={() => {
              setIsRunning(false);
              setRemaining(duration);
            }}
            className="p-3.5 rounded-2xl border border-border bg-card hover:bg-secondary text-ink-soft transition"
            title="Reset Timer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="lg:col-span-6 flex flex-col items-center justify-center bg-foreground text-background rounded-2xl p-8 text-center relative overflow-hidden">
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="96" cy="96" r="84" stroke="currentColor" strokeWidth="8" className="text-background/10 fill-none" />
            <circle
              cx="96"
              cy="96"
              r="84"
              stroke="hsl(var(--primary))"
              strokeWidth="8"
              strokeDasharray={527}
              strokeDashoffset={527 - (527 * progress) / 100}
              strokeLinecap="round"
              className="transition-all duration-500 fill-none"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="font-display text-5xl font-extrabold text-primary-foreground tracking-tight">
              {formatted}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-background/60 mt-1">
              {isRunning ? "Resting" : remaining === 0 ? "Set Time!" : "Ready"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
