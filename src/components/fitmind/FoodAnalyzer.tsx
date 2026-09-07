import { useState } from "react";
import { FOOD_DATABASE, type FoodItem } from "@/lib/fitness-engine";
import { Search, Flame, Salad, Scale, Clock, CheckCircle2, AlertCircle, Sparkles, HelpCircle } from "lucide-react";

export const FoodAnalyzer = () => {
  const [selectedFood, setSelectedFood] = useState<FoodItem>(FOOD_DATABASE[0]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [multiplier, setMultiplier] = useState<number>(1); // 1 = 1x default portion

  const categories = ["All", "Protein", "Carbs", "Fats", "Vegetables & Fruits", "Snack / Cheat"];

  const filtered = FOOD_DATABASE.filter((f) => {
    const matchesCat = selectedCategory === "All" || f.category === selectedCategory;
    const term = search.toLowerCase().trim();
    if (!term) return matchesCat;
    return (
      matchesCat &&
      (f.name.toLowerCase().includes(term) ||
        f.category.toLowerCase().includes(term) ||
        f.cutVerdict.toLowerCase().includes(term))
    );
  });

  const scaledCals = Math.round(selectedFood.calories * multiplier);
  const scaledProtein = +(selectedFood.protein * multiplier).toFixed(1);
  const scaledCarbs = +(selectedFood.carbs * multiplier).toFixed(1);
  const scaledFats = +(selectedFood.fats * multiplier).toFixed(1);
  const scaledFiber = +(selectedFood.fiber * multiplier).toFixed(1);

  return (
    <section id="food" className="py-24 bg-secondary/30 border-b border-border">
      <div className="container">
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">03 — Macro & Food Nutrition Analyzer</span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-2 text-balance">
            "Can I eat this?" <em className="not-italic text-primary">Know your numbers.</em>
          </h2>
          <p className="text-ink-soft mt-3 text-base">
            Search any food item to instantly see exact calories, protein, carbs, fats, and expert guidance on how much to eat whether cutting or bulking.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-2 px-4 rounded-xl text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? "bg-foreground text-background shadow-sm"
                    : "border border-border bg-card hover:bg-secondary text-ink-soft"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-ink-soft" />
            <input
              type="text"
              placeholder="Search food (e.g. pizza, chicken, banana, eggs, rice, paneer)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-10 py-2.5 text-xs"
            />
          </div>
        </div>

        {/* Grid & Detail Panel */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Food List */}
          <div className="lg:col-span-5 space-y-2.5 max-h-[620px] overflow-y-auto pr-2">
            {filtered.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-card border border-border text-ink-soft text-sm">
                No food found for "{search}". Ask our AI Coach directly in the chat below!
              </div>
            ) : (
              filtered.map((food) => (
                <div
                  key={food.id}
                  onClick={() => {
                    setSelectedFood(food);
                    setMultiplier(1);
                  }}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition ${
                    selectedFood?.id === food.id
                      ? "border-primary bg-primary/10 shadow-md"
                      : "border-border bg-card hover:bg-secondary"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-secondary text-foreground">
                          {food.category}
                        </span>
                        <span className="font-mono text-[10px] text-ink-soft">{food.portionDisplay}</span>
                      </div>
                      <h4 className="font-display font-bold text-sm text-foreground mt-1">{food.name}</h4>
                    </div>
                    <div className="text-right">
                      <div className="font-display font-extrabold text-base text-primary">{food.calories} kcal</div>
                      <div className="font-mono text-[10px] text-ink-soft">{food.protein}g P | {food.carbs}g C</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Interactive Scaled Macro Calculator Card */}
          <div className="lg:col-span-7 bg-foreground text-background rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl sticky top-24">
            {selectedFood ? (
              <>
                <div className="border-b border-background/20 pb-4 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-primary">
                      {selectedFood.category} Breakdown
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl font-extrabold text-primary-foreground mt-1">
                      {selectedFood.name}
                    </h3>
                    <div className="font-mono text-xs text-background/70 mt-1">
                      Standard Reference: {selectedFood.portionDisplay}
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-background/10 text-right shrink-0">
                    <div className="font-display text-4xl font-extrabold text-primary">{scaledCals}</div>
                    <div className="text-[10px] font-mono uppercase text-background/70">Total kcal</div>
                  </div>
                </div>

                {/* Portion Quantity Slider */}
                <div className="p-4 rounded-2xl bg-background/10 space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-background/80">Adjust Serving Multiplier:</span>
                    <span className="font-bold text-primary font-mono">{multiplier}× Serving</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={4}
                    step={0.25}
                    value={multiplier}
                    onChange={(e) => setMultiplier(+e.target.value)}
                    className="w-full accent-[hsl(var(--primary))]"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-background/60">
                    <span>0.5× (Snack)</span>
                    <span>1.0× (Standard)</span>
                    <span>2.0× (Double)</span>
                    <span>4.0× (Feast)</span>
                  </div>
                </div>

                {/* 4 Macro Pills */}
                <div className="grid grid-cols-4 gap-2.5 text-center">
                  <div className="p-3 rounded-xl bg-background/10">
                    <div className="font-display text-2xl font-bold text-primary">{scaledProtein}g</div>
                    <div className="text-[10px] font-mono text-background/70 mt-0.5">Protein</div>
                  </div>
                  <div className="p-3 rounded-xl bg-background/10">
                    <div className="font-display text-2xl font-bold text-accent">{scaledCarbs}g</div>
                    <div className="text-[10px] font-mono text-background/70 mt-0.5">Carbs</div>
                  </div>
                  <div className="p-3 rounded-xl bg-background/10">
                    <div className="font-display text-2xl font-bold text-background">{scaledFats}g</div>
                    <div className="text-[10px] font-mono text-background/70 mt-0.5">Fats</div>
                  </div>
                  <div className="p-3 rounded-xl bg-background/10">
                    <div className="font-display text-2xl font-bold text-background/80">{scaledFiber}g</div>
                    <div className="text-[10px] font-mono text-background/70 mt-0.5">Fiber</div>
                  </div>
                </div>

                {/* How Much to Eat Guide */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary">
                    <Scale className="h-4 w-4" />
                    <span>How Much Should I Eat? (Portion Sizing)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-background/10 text-xs text-background/90 space-y-1">
                    <div><strong>Target Portion:</strong> {selectedFood.recommendedPortion}</div>
                    <div className="text-background/70"><strong>Fat Loss / Cut:</strong> {selectedFood.cutVerdict}</div>
                    <div className="text-background/70"><strong>Muscle Bulk:</strong> {selectedFood.bulkVerdict}</div>
                  </div>
                </div>

                {/* Timing */}
                <div className="flex items-center justify-between text-xs pt-3 border-t border-background/20">
                  <div className="flex items-center gap-1.5 text-background/80">
                    <Clock className="h-3.5 w-3.5 text-accent" />
                    <span><strong>Best Timing:</strong> {selectedFood.timing}</span>
                  </div>
                  <a href="#chat" className="text-xs font-semibold text-primary hover:underline">
                    Ask coach about this food →
                  </a>
                </div>
              </>
            ) : (
              <div className="py-20 text-center text-background/60 text-sm">
                Select a food item to inspect calories and macros
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
