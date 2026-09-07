import { Dumbbell, Salad, Brain, Scale, Timer, Bookmark, ShieldCheck, Zap } from "lucide-react";

const items = [
  {
    icon: Dumbbell,
    title: "Periodized Split Engine",
    body: "Custom Push-Pull-Legs, Upper-Lower, and Full Body routines engineered with optimal RPE, tempo, and volume.",
  },
  {
    icon: Salad,
    title: "Precision Macro Targets",
    body: "Metabolic calorie & macronutrient calibrations calculated via Mifflin-St Jeor for cutting, maintaining, or lean bulking.",
  },
  {
    icon: Brain,
    title: "24/7 AI Coach in Your Pocket",
    body: "Instant answers for exercise form cues, plateau breaking, deload schedules, injury alternatives, and supplement stacks.",
  },
  {
    icon: Scale,
    title: "1RM & Barbell Plate Math",
    body: "Calculate your theoretical 1-rep maximums and visualize exact plate setups per side on Olympic barbells.",
  },
  {
    icon: Timer,
    title: "Inter-Set Rest & HIIT Timer",
    body: "Integrated rest countdown stopwatch with audible chimes to ensure precise recovery between heavy working sets.",
  },
  {
    icon: Bookmark,
    title: "Saved Routines & Live Mode",
    body: "Save your favorite splits for instant offline access and run live workout tracking sessions right on the gym floor.",
  },
];

export const Features = () => (
  <section id="features" className="py-24">
    <div className="container">
      <div className="flex items-end justify-between mb-14 gap-8 flex-wrap">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-primary">04 — Core Capabilities</span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold max-w-2xl text-balance mt-2">
            One platform. <em className="not-italic text-primary">Every</em> rep, meal & milestone.
          </h2>
        </div>
        <p className="max-w-md text-ink-soft text-sm leading-relaxed">
          A complete athletic intelligence system that combines exercise science, algorithmic nutrition, and hands-on gym tools into one cohesive app.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            className="group relative rounded-3xl border border-border bg-card p-7 hover:border-primary transition-all duration-300 shadow-[var(--shadow-card)] hover:-translate-y-1"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary mb-6 group-hover:bg-ember group-hover:text-primary-foreground transition duration-300">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold mb-2 text-foreground">{title}</h3>
            <p className="text-xs text-ink-soft leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
