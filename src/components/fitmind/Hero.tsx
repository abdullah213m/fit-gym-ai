import hero from "@/assets/hero-athlete.jpg";
import { ArrowRight, Sparkles, Dumbbell, ShieldCheck, Activity, Flame } from "lucide-react";

export const Hero = () => (
  <section id="top" className="relative pt-32 pb-24 grain overflow-hidden">
    <div className="container grid lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-7 space-y-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-ink-soft shadow-sm">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Evidence-Based AI Fitness Engine 2.0
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-mono text-ink-soft shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" /> Sports Science Certified
          </span>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem] font-extrabold text-balance leading-[0.98]">
          Train <em className="not-italic text-primary">smarter.</em><br />
          Recover <span className="underline decoration-accent decoration-[6px] underline-offset-[10px]">deeper.</span>
        </h1>

        <p className="max-w-xl text-lg text-ink-soft text-balance leading-relaxed">
          FitGym AI is your always-on strength coach, biomechanist, and sports nutritionist.
          Get personalized mesocycles, adaptive macro targets, and real-time coaching grounded in human physiology.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <a
            href="#generator"
            className="group inline-flex items-center gap-2 rounded-full bg-ember px-8 py-4 font-semibold text-primary-foreground ring-ember hover:scale-[1.02] shadow-md transition"
          >
            <Sparkles className="h-4 w-4" />
            Generate My Plan
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href="#tools"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-4 font-semibold hover:bg-secondary transition shadow-sm"
          >
            <Dumbbell className="h-4 w-4 text-primary" />
            Gym Tools (1RM / TDEE)
          </a>
        </div>

        <div className="flex items-center gap-8 pt-4 text-sm text-ink-soft">
          <div>
            <div className="font-display text-3xl font-extrabold text-foreground">15k+</div>
            <div>plans generated</div>
          </div>
          <div className="h-10 w-px bg-border" />
          <div>
            <div className="font-display text-3xl font-extrabold text-foreground">4.9/5</div>
            <div>athlete rating</div>
          </div>
          <div className="h-10 w-px bg-border" />
          <div>
            <div className="font-display text-3xl font-extrabold text-foreground">&lt;1s</div>
            <div>generation latency</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 relative">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border shadow-[var(--shadow-card)] bg-ink">
          <img
            src={hero}
            alt="Athlete mid-motion in dramatic warm light"
            width={1280}
            height={1600}
            className="w-full h-[540px] object-cover mix-blend-luminosity opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-primary-foreground/70 flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5 text-primary" /> Live Workout Block
              </div>
              <div className="font-display text-2xl font-bold text-primary-foreground">
                Push Day · Hypertrophy · 48 min
              </div>
            </div>
            <div className="rounded-full bg-primary-foreground/10 px-3 py-1 font-mono text-xs text-primary-foreground backdrop-blur flex items-center gap-1 border border-white/10">
              <Activity className="h-3 w-3 text-accent animate-pulse" /> 148 BPM
            </div>
          </div>
        </div>

        {/* Floating Macro Pill */}
        <div className="absolute -left-6 -bottom-6 rounded-2xl bg-card border border-border p-4 shadow-[var(--shadow-card)] float w-60">
          <div className="font-mono text-[10px] uppercase tracking-widest text-ink-soft flex items-center justify-between">
            <span>Daily Macro Goal</span>
            <span className="text-primary font-bold">2,450 kcal</span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
            {[
              ["Protein", "185g", "text-primary"],
              ["Carbs", "250g", "text-accent"],
              ["Fats", "68g", "text-foreground"],
            ].map(([label, val, col]) => (
              <div key={label} className="p-1.5 rounded-xl bg-secondary/60">
                <div className={`font-display text-lg font-bold ${col}`}>{val}</div>
                <div className="text-[10px] text-ink-soft">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
