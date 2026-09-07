import { useState, useEffect } from "react";
import { Flame, Bookmark, Moon, Sun, Menu, X, Sparkles } from "lucide-react";
import { getSavedPlans } from "@/lib/api";

interface NavProps {
  onOpenSavedPlans: () => void;
}

export const Nav = ({ onOpenSavedPlans }: NavProps) => {
  const [savedCount, setSavedCount] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);

    const updateCount = () => {
      const plans = getSavedPlans();
      setSavedCount(plans.length);
    };
    updateCount();
    window.addEventListener("storage", updateCount);
    return () => window.removeEventListener("storage", updateCount);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("dark")) {
      root.classList.remove("dark");
      setIsDark(false);
    } else {
      root.classList.add("dark");
      setIsDark(true);
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl transition-colors">
      <div className="container flex h-16 items-center justify-between">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center gap-2.5 font-display text-xl font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ember text-primary-foreground shadow-sm">
            <Flame className="h-5 w-5" />
          </span>
          <span>
            FitGym<span className="text-primary">.AI</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-ink-soft">
          <a href="#generator" className="hover:text-foreground transition">Generator</a>
          <a href="#exercises" className="hover:text-foreground transition">Exercises</a>
          <a href="#food" className="hover:text-foreground transition">Food & Macros</a>
          <a href="#chat" className="hover:text-foreground transition">AI Coach</a>
          <a href="#tools" className="hover:text-foreground transition">Gym Suite</a>
          <a href="#features" className="hover:text-foreground transition">Features</a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Saved Plans Button */}
          <button
            type="button"
            onClick={onOpenSavedPlans}
            className="relative p-2.5 rounded-xl border border-border bg-card hover:bg-secondary text-ink-soft hover:text-foreground transition flex items-center gap-1.5"
            title="Saved Plans"
          >
            <Bookmark className="h-4 w-4" />
            <span className="hidden sm:inline text-xs font-semibold">Saved</span>
            {savedCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-primary text-primary-foreground font-mono text-[10px] font-bold">
                {savedCount}
              </span>
            )}
          </button>

          {/* Dark / Light Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-border bg-card hover:bg-secondary text-ink-soft hover:text-foreground transition"
            title="Toggle Theme"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Start CTA */}
          <a
            href="#generator"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2 text-xs font-semibold text-background hover:opacity-90 shadow-sm transition"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Start Plan
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl border border-border bg-card text-foreground"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-border bg-background p-5 space-y-3 shadow-xl">
          <nav className="flex flex-col space-y-3 text-sm font-semibold">
            <a
              href="#generator"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-xl hover:bg-secondary transition"
            >
              🏋️ Generator
            </a>
            <a
              href="#exercises"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-xl hover:bg-secondary transition"
            >
              💪 Exercises & Form Cues
            </a>
            <a
              href="#food"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-xl hover:bg-secondary transition"
            >
              🥑 Food & Macro Analyzer
            </a>
            <a
              href="#chat"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-xl hover:bg-secondary transition"
            >
              💬 AI Coach
            </a>
            <a
              href="#tools"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-xl hover:bg-secondary transition"
            >
              🛠️ Gym Utility Suite (1RM, TDEE, Plates, Timer)
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-xl hover:bg-secondary transition"
            >
              ⚡ Features
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
