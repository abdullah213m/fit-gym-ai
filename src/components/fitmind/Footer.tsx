import { Flame, ShieldCheck, Heart } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-border py-12 bg-card">
    <div className="container flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-ink-soft">
      <div className="flex items-center gap-2.5 font-display text-lg font-bold text-foreground">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-ember text-primary-foreground shadow-sm">
          <Flame className="h-4 w-4" />
        </span>
        FitGym<span className="text-primary">.AI</span>
      </div>

      <div className="flex items-center gap-6 text-xs">
        <a href="#generator" className="hover:text-foreground transition">Generator</a>
        <a href="#chat" className="hover:text-foreground transition">Coach Chat</a>
        <a href="#tools" className="hover:text-foreground transition">Gym Suite</a>
        <a href="#features" className="hover:text-foreground transition">Features</a>
      </div>

      <div className="text-xs flex items-center gap-2">
        <ShieldCheck className="h-4 w-4 text-accent" />
        <span>© {new Date().getFullYear()} FitGym AI · Powered by Google Gemini & Sports Science</span>
      </div>
    </div>
  </footer>
);
