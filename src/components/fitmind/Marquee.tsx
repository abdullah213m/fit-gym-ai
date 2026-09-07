const items = ["Adaptive Programming", "Macro Tracking", "Recovery Science", "Real-time Coaching", "Progressive Overload", "Mind-Muscle"];
export const Marquee = () => (
  <div className="border-y border-border bg-foreground text-background overflow-hidden py-5">
    <div className="marquee whitespace-nowrap font-display text-4xl uppercase">
      {[...items, ...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-12">
          {t}
          <span className="text-primary">✦</span>
        </span>
      ))}
    </div>
  </div>
);
