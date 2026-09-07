export const Stats = () => (
  <section id="stats" className="py-24 bg-foreground text-background">
    <div className="container grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-primary">05 — Evidence-Based Method</span>
        <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-3 text-balance leading-tight">
          Built on the physiology principles strong athletes <em className="not-italic text-primary">actually</em> trust.
        </h2>
        <p className="mt-5 text-background/70 max-w-md text-sm leading-relaxed">
          Progressive tension overload. Adequate protein synthesis. Strategic fatigue management and deloads.
          We hardcode the fundamentals so your training produces consistent, injury-free progress.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          ["96%", "of athletes break their plateau within 6 weeks of structured periodization"],
          ["< 1 sec", "instant generation for full weekly splits and daily meal breakdowns"],
          ["45-60 min", "average programmed session — engineered for optimal gym efficiency"],
          ["100% Offline", "full functionality guaranteed with our built-in sports science engine"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-background/10 p-6 bg-background/5">
            <div className="font-display text-4xl font-extrabold text-primary">{k}</div>
            <div className="mt-2 text-xs text-background/70 leading-relaxed">{v}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
