import { useState } from "react";
import { Nav } from "@/components/fitmind/Nav";
import { Hero } from "@/components/fitmind/Hero";
import { Marquee } from "@/components/fitmind/Marquee";
import { Generator } from "@/components/fitmind/Generator";
import { ExerciseFinder } from "@/components/fitmind/ExerciseFinder";
import { FoodAnalyzer } from "@/components/fitmind/FoodAnalyzer";
import { Chat } from "@/components/fitmind/Chat";
import { GymTools } from "@/components/fitmind/GymTools";
import { Features } from "@/components/fitmind/Features";
import { Stats } from "@/components/fitmind/Stats";
import { Footer } from "@/components/fitmind/Footer";
import { SavedPlansModal } from "@/components/fitmind/SavedPlansModal";
import { LiveWorkoutModal } from "@/components/fitmind/LiveWorkoutModal";

const Index = () => {
  const [savedPlansOpen, setSavedPlansOpen] = useState(false);
  const [liveWorkoutOpen, setLiveWorkoutOpen] = useState(false);
  const [liveWorkoutPlan, setLiveWorkoutPlan] = useState<string>("");

  const handleStartLiveWorkout = (planText: string) => {
    setLiveWorkoutPlan(planText);
    setLiveWorkoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      <Nav onOpenSavedPlans={() => setSavedPlansOpen(true)} />
      <main>
        <Hero />
        <Marquee />
        <Generator
          onStartLiveWorkout={handleStartLiveWorkout}
          onOpenSavedPlans={() => setSavedPlansOpen(true)}
        />
        <ExerciseFinder />
        <FoodAnalyzer />
        <Chat />
        <GymTools />
        <Features />
        <Stats />
      </main>
      <Footer />

      {/* Modals */}
      <SavedPlansModal open={savedPlansOpen} onOpenChange={setSavedPlansOpen} />
      <LiveWorkoutModal
        open={liveWorkoutOpen}
        onOpenChange={setLiveWorkoutOpen}
        initialPlanText={liveWorkoutPlan}
      />
    </div>
  );
};

export default Index;
