import { describe, it, expect } from "vitest";
import {
  generateBuiltinWorkout,
  generateBuiltinNutrition,
  generateBuiltinCoachResponse,
  EXERCISE_DATABASE,
  FOOD_DATABASE,
} from "@/lib/fitness-engine";
import { getSavedPlans, savePlanToStorage, deleteSavedPlan } from "@/lib/api";

describe("FitMind Sports Science Intelligence Engine", () => {
  it("generates a structured workout program with periodization and split details", () => {
    const workout = generateBuiltinWorkout({
      goal: "Build Muscle Hypertrophy",
      level: "Intermediate",
      daysPerWeek: 4,
      split: "Upper / Lower",
      equipment: "Full gym",
    });

    expect(workout).toContain("# ⚡ FitMind AI Customized Program");
    expect(workout).toContain("Push");
    expect(workout).toContain("Progressive Overload");
  });

  it("contains comprehensive exercise directory with muscle groups", () => {
    const arms = EXERCISE_DATABASE.filter((e) => e.muscleGroup === "arms");
    const abs = EXERCISE_DATABASE.filter((e) => e.muscleGroup === "abs");
    const legs = EXERCISE_DATABASE.filter((e) => e.muscleGroup === "legs");

    expect(arms.length).toBeGreaterThan(0);
    expect(abs.length).toBeGreaterThan(0);
    expect(legs.length).toBeGreaterThan(0);
  });

  it("contains extensive food macro database with portion recommendations", () => {
    const chicken = FOOD_DATABASE.find((f) => f.id === "chicken-breast");
    const pizza = FOOD_DATABASE.find((f) => f.id === "pizza-slice");

    expect(chicken).toBeDefined();
    expect(chicken?.protein).toBe(31);
    expect(pizza).toBeDefined();
    expect(pizza?.calories).toBe(290);
  });

  it("answers hand / arms exercise questions with biceps, triceps, and forearms", () => {
    const reply = generateBuiltinCoachResponse("What exercises for hands and arms?");
    expect(reply).toContain("Hand, Arm & Forearm");
    expect(reply).toContain("Incline Dumbbell Curls");
    expect(reply).toContain("Overhead Cable Rope Extension");
  });

  it("answers abs questions with six-pack exercises and core form cues", () => {
    const reply = generateBuiltinCoachResponse("Which exercises for abs and core?");
    expect(reply).toContain("Abs & Core Shred Blueprint");
    expect(reply).toContain("Kneeling Cable Rope Crunches");
    expect(reply).toContain("Hanging Leg");
  });

  it("answers legs questions with quad, hamstring, and calf routines", () => {
    const reply = generateBuiltinCoachResponse("Give me leg exercises");
    expect(reply).toContain("Ultimate Leg Day");
    expect(reply).toContain("Barbell Back Squat");
    expect(reply).toContain("Romanian Deadlifts");
  });

  it("answers food and calorie questions with exact macros and portion guidance", () => {
    const reply = generateBuiltinCoachResponse("Can I eat pizza on a cut?");
    expect(reply).toContain("Pizza");
    expect(reply).toContain("290 kcal");
    expect(reply).toContain("Protein:");
    expect(reply).toContain("How Much Should I Eat?");
  });

  it("handles plan storage, retrieval, and deletion in local storage", () => {
    const newPlan = savePlanToStorage({
      title: "Test Upper Lower Split",
      type: "workout",
      content: "Test workout content",
    });

    expect(newPlan.id).toBeDefined();
    const plans = getSavedPlans();
    expect(plans.some((p) => p.id === newPlan.id)).toBe(true);

    const remaining = deleteSavedPlan(newPlan.id);
    expect(remaining.some((p) => p.id === newPlan.id)).toBe(false);
  });
});
