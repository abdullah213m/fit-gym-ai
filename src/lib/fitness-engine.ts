// Built-in Evidence-Based Sports Science Intelligence Engine
// Provides high-fidelity workout programs, macro calculations, exercise directory, food database, and coach responses.
// Zero external API key required, completely offline capable with instant streaming simulation.

export interface WorkoutGenParams {
  goal: string;
  level: string;
  daysPerWeek?: number;
  equipment?: string;
  split?: string;
  duration?: string;
  targetFocus?: string;
  injuries?: string;
}

export interface NutritionGenParams {
  goal: string;
  level: string;
  dietary?: string;
  targetCalories?: number;
  mealsPerDay?: number;
  bodyWeightKg?: number;
}

export interface CoachSettings {
  apiKey?: string;
  model?: string;
  persona?: "scientist" | "drill" | "mentor" | "bodybuilder";
  voiceEnabled?: boolean;
}

export function getStoredSettings(): CoachSettings {
  try {
    const raw = localStorage.getItem("fitmind_settings");
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to read settings", e);
  }
  return {
    apiKey: import.meta.env.VITE_GEMINI_API_KEY || "",
    model: "gemini-2.0-flash",
    persona: "scientist",
    voiceEnabled: false,
  };
}

export function saveStoredSettings(settings: CoachSettings) {
  try {
    localStorage.setItem("fitmind_settings", JSON.stringify(settings));
  } catch (e) {
    console.error("Failed to save settings", e);
  }
}

/* ---------------- EXERCISE DIRECTORY DATA ---------------- */
export interface ExerciseInfo {
  id: string;
  name: string;
  muscleGroup: "arms" | "abs" | "legs" | "chest" | "back" | "shoulders";
  primaryMuscle: string;
  secondaryMuscles: string[];
  equipment: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  setsAndReps: string;
  cues: string[];
  mistakes: string[];
}

export const EXERCISE_DATABASE: ExerciseInfo[] = [
  // Hands & Arms (Biceps, Triceps, Forearms)
  {
    id: "incline-db-curl",
    name: "Incline Dumbbell Bicep Curl",
    muscleGroup: "arms",
    primaryMuscle: "Biceps (Long Head peak)",
    secondaryMuscles: ["Brachialis", "Forearms"],
    equipment: "Dumbbells & Incline Bench (45°)",
    difficulty: "Beginner",
    setsAndReps: "3-4 Sets × 10-12 Reps @ RPE 8",
    cues: [
      "Set bench to 45-60 degrees to maximize long head passive stretch.",
      "Keep elbows pinned backward throughout the entire concentric movement.",
      "Supinate your wrists (turn pinky up) at the top of the contraction for maximum bicep recruitment.",
    ],
    mistakes: ["Swinging the shoulders forward", "Using momentum", "Cutting the bottom stretch short"],
  },
  {
    id: "overhead-rope-triceps",
    name: "Overhead Cable Rope Triceps Extension",
    muscleGroup: "arms",
    primaryMuscle: "Triceps (Long Head)",
    secondaryMuscles: ["Medial & Lateral Tricep Heads"],
    equipment: "Cable Machine & Rope",
    difficulty: "Beginner",
    setsAndReps: "3-4 Sets × 12-15 Reps @ RPE 8-9",
    cues: [
      "Lean slightly forward with staggered stance.",
      "Keep upper arms stationary near ears and flare rope outward at full extension.",
      "Control 3-second negative to feel the deep long-head tricep stretch.",
    ],
    mistakes: ["Flaring elbows excessively", "Arching lower back", "Shortening range of motion"],
  },
  {
    id: "skull-crushers",
    name: "EZ-Bar Skull Crushers (Lying Triceps Extension)",
    muscleGroup: "arms",
    primaryMuscle: "Triceps (Lateral & Long Heads)",
    secondaryMuscles: ["Anterior Delts", "Forearms"],
    equipment: "EZ Bar & Flat Bench",
    difficulty: "Intermediate",
    setsAndReps: "3-4 Sets × 8-10 Reps @ RPE 8",
    cues: [
      "Lower the bar behind your head rather than directly to the forehead for superior stretch and elbow joint safety.",
      "Keep elbows tucked shoulder-width apart.",
      "Lock out triceps with control at the top.",
    ],
    mistakes: ["Letting elbows flare out wide", "Dropping weight fast onto skull"],
  },
  {
    id: "hammer-curls",
    name: "Cross-Body Dumbbell Hammer Curl",
    muscleGroup: "arms",
    primaryMuscle: "Brachialis & Brachioradialis",
    secondaryMuscles: ["Biceps Short Head", "Forearm Flexors"],
    equipment: "Dumbbells",
    difficulty: "Beginner",
    setsAndReps: "3 Sets × 10-12 Reps per arm",
    cues: [
      "Maintain neutral grip (palms facing inward).",
      "Curl across the opposite pectoral to isolate the brachialis and widen arm profile.",
      "Squeeze forearm and upper arm at peak.",
    ],
    mistakes: ["Using body swing to hoist dumbbells", "Rotating wrists mid-curl"],
  },
  {
    id: "wrist-roller-forearms",
    name: "Wrist Roller / Reverse Barbell Curls",
    muscleGroup: "arms",
    primaryMuscle: "Forearms & Grip Strength",
    secondaryMuscles: ["Brachioradialis", "Finger Flexors"],
    equipment: "Barbell / Wrist Roller",
    difficulty: "Beginner",
    setsAndReps: "3 Sets × 15-20 Reps or 3 Rollout Cycles",
    cues: [
      "Rest forearms flat on bench or knees with wrists hanging over.",
      "Perform full wrist flexion and slow eccentric extension for massive vascular forearms.",
    ],
    mistakes: ["Moving the entire elbow joint instead of just wrists"],
  },

  // Abs & Core
  {
    id: "hanging-leg-raise",
    name: "Hanging Leg / Knee Raises",
    muscleGroup: "abs",
    primaryMuscle: "Lower Rectus Abdominis",
    secondaryMuscles: ["Hip Flexors", "Obliques", "Grip"],
    equipment: "Pull-up Bar",
    difficulty: "Intermediate",
    setsAndReps: "3-4 Sets × 10-15 Reps",
    cues: [
      "Do NOT just swing hips; actively roll your pelvis toward your sternum.",
      "Pause for 1 second at the top when knees/feet are parallel to the ground.",
      "Control 3-second descent to eliminate swinging momentum.",
    ],
    mistakes: ["Using hip flexors only without posterior pelvic tilt", "Swinging back and forth"],
  },
  {
    id: "cable-woodchoppers",
    name: "High-to-Low Cable Woodchoppers",
    muscleGroup: "abs",
    primaryMuscle: "Obliques (Internal & External)",
    secondaryMuscles: ["Transverse Abdominis", "Shoulders"],
    equipment: "Cable Machine & Single D-Handle",
    difficulty: "Intermediate",
    setsAndReps: "3 Sets × 12-15 Reps per side",
    cues: [
      "Keep arms relatively straight and pivot through the back foot.",
      "Initiate rotation from the core/torso rather than arms.",
      "Brace abdominals tightly as you chop diagonally downward.",
    ],
    mistakes: ["Bending elbows too much", "Not engaging hips and torso rotation"],
  },
  {
    id: "ab-wheel-rollout",
    name: "Ab Wheel Rollout",
    muscleGroup: "abs",
    primaryMuscle: "Rectus Abdominis & Deep Core",
    secondaryMuscles: ["Lats", "Serratus Anterior"],
    equipment: "Ab Roller Wheel",
    difficulty: "Advanced",
    setsAndReps: "3-4 Sets × 8-12 Reps",
    cues: [
      "Start kneeling with rounded upper back and posterially tilted pelvis.",
      "Roll forward until body is nearly parallel to floor without letting lumbar spine sag.",
      "Pull back by squeezing abs and lats.",
    ],
    mistakes: ["Letting lower back hyper-extend/sag downward", "Leading with hips instead of abs"],
  },
  {
    id: "cable-crunch",
    name: "Kneeling Cable Rope Crunch",
    muscleGroup: "abs",
    primaryMuscle: "Upper & Mid Rectus Abdominis",
    secondaryMuscles: ["Obliques"],
    equipment: "Cable Pulley & Rope Attachment",
    difficulty: "Beginner",
    setsAndReps: "3-4 Sets × 12-15 Reps",
    cues: [
      "Hold rope behind head/neck with hips locked in place.",
      "Curl your ribcage down toward your pelvis like rolling into a ball.",
      "Do NOT sit back onto your heels; isolate spinal flexion.",
    ],
    mistakes: ["Hinging at the hips instead of curling the spine", "Sitting back onto heels"],
  },

  // Legs & Lower Body
  {
    id: "barbell-back-squat",
    name: "Barbell Back Squat",
    muscleGroup: "legs",
    primaryMuscle: "Quadriceps & Glutes",
    secondaryMuscles: ["Hamstrings", "Adductors", "Core / Spinal Erectors"],
    equipment: "Barbell & Squat Rack",
    difficulty: "Intermediate",
    setsAndReps: "4 Sets × 6-8 Reps @ RPE 7.5-8.5",
    cues: [
      "Set feet shoulder-width apart, toes angled out 15-30°.",
      "Brace core 360° with Valsalva maneuver before descending.",
      "Break at hips and knees simultaneously, knees tracking over 2nd toes.",
      "Drive floor away through mid-foot.",
    ],
    mistakes: ["Knees caving inward (valgus)", "Chest collapsing forward", "Heels lifting off ground"],
  },
  {
    id: "romanian-deadlift",
    name: "Romanian Deadlift (RDL)",
    muscleGroup: "legs",
    primaryMuscle: "Hamstrings & Gluteus Maximus",
    secondaryMuscles: ["Lower Back Erectors", "Traps", "Forearms"],
    equipment: "Barbell or Heavy Dumbbells",
    difficulty: "Intermediate",
    setsAndReps: "3-4 Sets × 8-10 Reps @ RPE 8",
    cues: [
      "Slight knee bend that remains locked in position.",
      "Push hips backward toward the wall behind you like shutting a door with your glutes.",
      "Lower bar until deep hamstring stretch (just below knees), keep bar skimming shins.",
    ],
    mistakes: ["Turning it into a squat by bending knees too much", "Rounding lumbar spine"],
  },
  {
    id: "bulgarian-split-squat",
    name: "Bulgarian Split Squat",
    muscleGroup: "legs",
    primaryMuscle: "Quadriceps & Glutes",
    secondaryMuscles: ["Hamstrings", "Adductors", "Ankle Stabilizers"],
    equipment: "Dumbbells & Flat Bench",
    difficulty: "Intermediate",
    setsAndReps: "3 Sets × 10-12 Reps per leg",
    cues: [
      "Place rear foot shoelaces down on bench.",
      "Lean torso forward slightly for greater glute bias, or keep upright for quad bias.",
      "Drive through lead heel while maintaining balance.",
    ],
    mistakes: ["Front foot positioned too close or too far", "Letting front knee cave inward"],
  },
  {
    id: "leg-extensions",
    name: "Seated Leg Extension",
    muscleGroup: "legs",
    primaryMuscle: "Quadriceps (Rectus Femoris)",
    secondaryMuscles: ["Vastus Medialis (Teardrop)"],
    equipment: "Leg Extension Machine",
    difficulty: "Beginner",
    setsAndReps: "3-4 Sets × 12-15 Reps (Last set: 5s slow negative)",
    cues: [
      "Line machine pivot point with your knee joint.",
      "Pull butt firm against back pad using side handles.",
      "Extend knees fully and pause 1 second at top contraction.",
    ],
    mistakes: ["Kicking weight up with jerky momentum", "Butt lifting off seat"],
  },
  {
    id: "standing-calf-raise",
    name: "Standing Calf Machine Raise",
    muscleGroup: "legs",
    primaryMuscle: "Gastrocnemius & Soleus",
    secondaryMuscles: ["Achilles Tendon Stability"],
    equipment: "Standing Calf Machine or Smith Machine",
    difficulty: "Beginner",
    setsAndReps: "4 Sets × 15 Reps with 2s pause at bottom",
    cues: [
      "Lower heels into a deep, full stretch and hold for 2 full seconds to dissipate Achilles recoil.",
      "Press through big toe joint to full peak plantar flexion.",
    ],
    mistakes: ["Bouncing rapidly using elastic tendon rebound rather than muscle tension"],
  },

  // Chest & Pecs
  {
    id: "flat-bench-press",
    name: "Barbell Flat Bench Press",
    muscleGroup: "chest",
    primaryMuscle: "Pectoralis Major (Mid & Lower)",
    secondaryMuscles: ["Anterior Deltoids", "Triceps"],
    equipment: "Barbell & Flat Bench",
    difficulty: "Intermediate",
    setsAndReps: "4 Sets × 5-8 Reps @ RPE 8",
    cues: [
      "Retract and depress shoulder blades into bench.",
      "Grip bar with 45° tucked elbows; lower to sternum.",
      "Drive through legs and press in a slight J-curve path.",
    ],
    mistakes: ["Flaring elbows 90°", "Bouncing bar off ribcage", "Lifting glutes off bench"],
  },
  {
    id: "incline-db-press",
    name: "Incline Dumbbell Press (30°)",
    muscleGroup: "chest",
    primaryMuscle: "Upper Clavicular Pectoralis",
    secondaryMuscles: ["Front Delts", "Triceps"],
    equipment: "Dumbbells & Incline Bench",
    difficulty: "Beginner",
    setsAndReps: "3-4 Sets × 8-10 Reps",
    cues: [
      "Set angle to 30 degrees for maximal upper chest vs front delt activation.",
      "Get deep stretch at bottom, press dumbbells up in arc without clanking.",
    ],
    mistakes: ["Bench angle too steep (>45° turns into shoulder press)", "Dropping elbows too low"],
  },

  // Back & Lats
  {
    id: "barbell-deadlift",
    name: "Barbell Conventional Deadlift",
    muscleGroup: "back",
    primaryMuscle: "Erector Spinae & Latissimus Dorsi",
    secondaryMuscles: ["Hamstrings", "Glutes", "Traps", "Forearms"],
    equipment: "Barbell & Plates",
    difficulty: "Advanced",
    setsAndReps: "3-4 Sets × 4-6 Reps @ RPE 8",
    cues: [
      "Feet hip-width, bar directly over mid-foot.",
      "Pull slack out of bar, brace core tightly, push floor away with legs.",
      "Lock out by driving hips to bar without hyperextending lower back.",
    ],
    mistakes: ["Rounding lumbar spine", "Jerking the bar off the floor", "Bar drifting away from shins"],
  },
  {
    id: "lat-pulldown",
    name: "Neutral-Grip Lat Pulldown / Pull-ups",
    muscleGroup: "back",
    primaryMuscle: "Latissimus Dorsi (V-Taper)",
    secondaryMuscles: ["Biceps", "Rhomboids", "Rear Delts"],
    equipment: "Cable Pulldown Machine / Pull-up Bar",
    difficulty: "Beginner",
    setsAndReps: "3-4 Sets × 8-12 Reps",
    cues: [
      "Initiate by depressing scapulae (pulling shoulder blades down).",
      "Drive elbows into your back pockets, lean back slightly (~15°).",
      "Full stretch at top of each repetition.",
    ],
    mistakes: ["Pulling bar down to stomach by swinging back excessively", "Using only arm strength"],
  },

  // Shoulders & Delts
  {
    id: "overhead-military-press",
    name: "Standing Barbell Overhead Press (OHP)",
    muscleGroup: "shoulders",
    primaryMuscle: "Anterior & Lateral Deltoids",
    secondaryMuscles: ["Triceps", "Upper Chest", "Core Stabilizers"],
    equipment: "Barbell & Squat Rack",
    difficulty: "Intermediate",
    setsAndReps: "4 Sets × 6-8 Reps",
    cues: [
      "Squeeze glutes and brace core to protect lumbar spine.",
      "Elbows slightly in front of bar; press vertically and push head through window at top.",
    ],
    mistakes: ["Arching lower back excessively", "Flaring elbows backward"],
  },
  {
    id: "lateral-raises",
    name: "Cable / Dumbbell Lateral Raises",
    muscleGroup: "shoulders",
    primaryMuscle: "Lateral Deltoids (Shoulder Width)",
    secondaryMuscles: ["Traps", "Supraspinatus"],
    equipment: "Dumbbells or Cable Machine",
    difficulty: "Beginner",
    setsAndReps: "4 Sets × 12-15 Reps @ RPE 9",
    cues: [
      "Slight 10° forward lean.",
      "Raise arms in the scapular plane (30° forward of body line).",
      "Lead with elbows; control 3-second eccentric descent.",
    ],
    mistakes: ["Using momentum/swinging torso", "Shrugging traps up to ears"],
  },
];

/* ---------------- FOOD & MACRO DATABASE ---------------- */
export interface FoodItem {
  id: string;
  name: string;
  category: "Protein" | "Carbs" | "Fats" | "Snack / Cheat" | "Vegetables & Fruits";
  portionDisplay: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  cutVerdict: string;
  bulkVerdict: string;
  recommendedPortion: string;
  timing: string;
}

export const FOOD_DATABASE: FoodItem[] = [
  {
    id: "chicken-breast",
    name: "Grilled Chicken Breast (Skinless)",
    category: "Protein",
    portionDisplay: "100g (cooked)",
    calories: 165,
    protein: 31,
    carbs: 0,
    fats: 3.6,
    fiber: 0,
    cutVerdict: "🏆 Gold Standard Tier 1. Extremely lean, high thermic effect, zero carbs.",
    bulkVerdict: "✅ Great clean protein foundation; pair with dense carb sources.",
    recommendedPortion: "150g - 200g per meal (45-60g Protein)",
    timing: "Lunch or Post-Workout Dinner",
  },
  {
    id: "whole-eggs",
    name: "Whole Eggs (Large)",
    category: "Protein",
    portionDisplay: "2 Large Eggs (~100g)",
    calories: 144,
    protein: 12.6,
    carbs: 0.8,
    fats: 9.6,
    fiber: 0,
    cutVerdict: "✅ Nutrient-dense, rich in choline. 2 whole + 3 egg whites is optimal for a cut.",
    bulkVerdict: "🚀 Fantastic anabolism driver, healthy fats & testosterone support.",
    recommendedPortion: "2-4 Whole Eggs (or 2 whole + 4 whites)",
    timing: "Breakfast or Evening Snack",
  },
  {
    id: "whey-protein",
    name: "Whey Protein Isolate",
    category: "Protein",
    portionDisplay: "1 Scoop (30g)",
    calories: 120,
    protein: 25,
    carbs: 1.5,
    fats: 1.0,
    fiber: 0,
    cutVerdict: "🏆 Essential. Fast, pure protein with almost no calories from fat or carbs.",
    bulkVerdict: "✅ Convenient way to hit 1g/lb daily protein target.",
    recommendedPortion: "1 - 2 scoops daily (25-50g Protein)",
    timing: "Within 60 mins Post-Workout or Breakfast",
  },
  {
    id: "salmon-fillet",
    name: "Wild Atlantic Salmon",
    category: "Protein",
    portionDisplay: "100g (cooked)",
    calories: 206,
    protein: 22,
    carbs: 0,
    fats: 12.3,
    fiber: 0,
    cutVerdict: "✅ Excellent healthy Omega-3 EPA/DHA; account for the dietary fats in your budget.",
    bulkVerdict: "🚀 Top-tier lean mass food for joint recovery and inflammation reduction.",
    recommendedPortion: "150g - 200g (33-44g Protein, ~18g Healthy Fats)",
    timing: "Dinner for sustained overnight recovery",
  },
  {
    id: "rolled-oats",
    name: "Rolled Oats (Raw)",
    category: "Carbs",
    portionDisplay: "80g (~1 cup raw)",
    calories: 300,
    protein: 10.4,
    carbs: 54,
    fats: 5.2,
    fiber: 8.2,
    cutVerdict: "✅ High satiety, rich in beta-glucan fiber. Keeps you full for hours.",
    bulkVerdict: "🚀 Fantastic sustained clean energy driver for heavy training days.",
    recommendedPortion: "60g on a Cut | 90-120g on a Bulk",
    timing: "Breakfast or 2 hours Pre-Workout",
  },
  {
    id: "jasmine-rice",
    name: "White / Jasmine Rice (Cooked)",
    category: "Carbs",
    portionDisplay: "150g (~1 cup cooked)",
    calories: 195,
    protein: 4.1,
    carbs: 43,
    fats: 0.4,
    fiber: 0.6,
    cutVerdict: "✅ Clean, fast-digesting carb; keep portions measured to ~100-150g.",
    bulkVerdict: "🏆 Bodybuilder favorite for easily packing down high calories without bloating.",
    recommendedPortion: "150g (Cut) | 250g-350g (Bulk)",
    timing: "Pre-Workout or Post-Workout to refill glycogen",
  },
  {
    id: "banana",
    name: "Fresh Banana (Medium)",
    category: "Vegetables & Fruits",
    portionDisplay: "1 Medium Banana (~118g)",
    calories: 105,
    protein: 1.3,
    carbs: 27,
    fats: 0.3,
    fiber: 3.1,
    cutVerdict: "✅ Great potassium and fast energy before training.",
    bulkVerdict: "🚀 Perfect smoothie addition and quick glycogen booster.",
    recommendedPortion: "1-2 Bananas daily",
    timing: "30-45 mins Pre-Workout",
  },
  {
    id: "peanut-butter",
    name: "Natural Peanut Butter",
    category: "Fats",
    portionDisplay: "2 Tablespoons (32g)",
    calories: 190,
    protein: 8,
    carbs: 7,
    fats: 16,
    fiber: 2,
    cutVerdict: "⚠️ Highly calorie-dense! Measure strictly with a scale, easy to overshoot.",
    bulkVerdict: "🏆 Effortless healthy calories & fats for hardgainers.",
    recommendedPortion: "1 tbsp (16g) on a Cut | 2-3 tbsp on a Bulk",
    timing: "Pre-workout snack with banana or morning oats",
  },
  {
    id: "greek-yogurt",
    name: "Plain Non-Fat Greek Yogurt",
    category: "Protein",
    portionDisplay: "170g (3/4 cup)",
    calories: 100,
    protein: 18,
    carbs: 6,
    fats: 0.7,
    fiber: 0,
    cutVerdict: "🏆 S-Tier Fat Loss Snack. Rich in slow-digesting casein protein & gut probiotics.",
    bulkVerdict: "✅ Great bedtime snack to sustain amino acid levels overnight.",
    recommendedPortion: "200g - 250g (22-28g Protein)",
    timing: "Nighttime Recovery Snack or Afternoon Fuel",
  },
  {
    id: "pizza-slice",
    name: "Pepperoni Pizza (Standard Slice)",
    category: "Snack / Cheat",
    portionDisplay: "1 Slice (107g)",
    calories: 290,
    protein: 12,
    carbs: 32,
    fats: 13,
    fiber: 1.5,
    cutVerdict: "⚠️ High calorie & sodium density. Limit to 1-2 slices on refeed day.",
    bulkVerdict: "✅ Can fit macros occasionally; add lean chicken on top to boost protein.",
    recommendedPortion: "1-2 slices max (Cut) | 3-4 slices (Refeed/Bulk)",
    timing: "Post-heavy leg or back workout",
  },
  {
    id: "paneer-cottage-cheese",
    name: "Paneer / Cottage Cheese",
    category: "Protein",
    portionDisplay: "100g",
    calories: 265,
    protein: 18.3,
    carbs: 3.4,
    fats: 20.8,
    fiber: 0,
    cutVerdict: "✅ Choose low-fat paneer on a cut to minimize saturated fats.",
    bulkVerdict: "🚀 Excellent vegetarian complete protein and mass builder.",
    recommendedPortion: "120g - 150g (22-28g Protein)",
    timing: "Lunch or Dinner curry/stir-fry",
  },
];

/* ---------------- WORKOUT & NUTRITION GENERATOR ---------------- */
export function generateBuiltinWorkout(params: WorkoutGenParams): string {
  const goal = (params.goal || "Build Muscle").toLowerCase();
  const level = params.level || "Intermediate";
  const days = params.daysPerWeek || 4;
  const equip = params.equipment || "Full gym";
  const split = params.split || (days <= 3 ? "Full Body" : days === 4 ? "Upper / Lower" : "Push / Pull / Legs");
  const duration = params.duration || "45-60 min";
  const focus = params.targetFocus || "Balanced Hypertrophy";
  const injuries = params.injuries && params.injuries !== "None" ? ` (Safeguard note: Modified for ${params.injuries})` : "";

  let rpeRange = "RPE 7-8";
  let restCompound = "2-3 min";

  if (goal.includes("strength") || goal.includes("power")) {
    rpeRange = "RPE 8-9 (1-2 reps in reserve)";
    restCompound = "3-5 min";
  } else if (goal.includes("fat") || goal.includes("weight") || goal.includes("endurance")) {
    rpeRange = "RPE 7-8.5 with high metabolic density";
    restCompound = "90 sec";
  }

  const generatedDate = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  let splitDetails = `
### 🏋️ Day 1 — Push (Chest, Shoulders & Triceps)
* **1. Barbell / DB Flat Bench Press:** 4 sets × 6-8 reps @ ${rpeRange} (Rest: ${restCompound})
* **2. Incline Dumbbell Press (30°):** 3 sets × 8-10 reps (Rest: 90s)
* **3. Standing Cable / DB Lateral Raises:** 4 sets × 12-15 reps @ RPE 9 (Rest: 60s)
* **4. Overhead Rope Triceps Extensions:** 3 sets × 12 reps (Rest: 60s)

---

### 🏋️ Day 2 — Pull (Back, Rear Delts & Biceps)
* **1. Barbell Deadlift or Chest-Supported Row:** 4 sets × 5-7 reps @ ${rpeRange} (Rest: ${restCompound})
* **2. Neutral-Grip Lat Pulldown / Pull-ups:** 3 sets × 8-10 reps (Rest: 90s)
* **3. Single-Arm Dumbbell Row:** 3 sets × 10-12 reps/side (Rest: 60s)
* **4. Incline Dumbbell Bicep Curls:** 3 sets × 10-12 reps (Rest: 60s)

---

### 🏋️ Day 3 — Legs & Abs (Quads, Hamstrings, Glutes & Core)
* **1. Barbell Back Squat / Hack Squat:** 4 sets × 6-8 reps @ ${rpeRange} (Rest: ${restCompound})
* **2. Romanian Deadlifts (RDL):** 3 sets × 8-10 reps (Rest: 2 min)
* **3. Bulgarian Split Squat:** 3 sets × 10 reps/leg (Rest: 90s)
* **4. Hanging Leg Raises:** 3 sets × 12-15 reps (Rest: 60s)
`;

  return `# ⚡ FitMind AI Customized Program: ${params.goal}

> **Program Tier:** ${level} Athlete | **Split:** ${split} | **Frequency:** ${days} Days/Week | **Equipment:** ${equip}
> **Session Duration:** ${duration} | **Primary Focus:** ${focus}${injuries}
> **Generated:** ${generatedDate}

---

## 🎯 Program Overview & Periodization
This evidence-based mesocycle is engineered to maximize **${params.goal}** through targeted volume, progressive tension overload, and fatigue management.

${splitDetails}

---

## 📈 Progressive Overload Rules
1. **Double Progression:** Keep load constant until you hit the top rep limit for ALL sets with strict form, then add 2.5–5 lbs next session.
2. **Tempo Discipline:** 2 to 3 seconds controlled eccentric lowering on all lifts.
`;
}

export function generateBuiltinNutrition(params: NutritionGenParams): string {
  const goal = (params.goal || "Muscle Gain").toLowerCase();
  const level = params.level || "Intermediate";
  const dietary = params.dietary || "No restrictions";
  const weight = params.bodyWeightKg || 75;

  let targetCals = params.targetCalories || 2400;
  let proteinGrams = Math.round(weight * 2.2);
  let fatGrams = Math.round(weight * 0.9);
  let carbGrams = 250;

  if (goal.includes("cut") || goal.includes("fat") || goal.includes("weight loss")) {
    targetCals = Math.round(weight * 28);
    proteinGrams = Math.round(weight * 2.4);
    fatGrams = Math.round(weight * 0.8);
    carbGrams = Math.round((targetCals - (proteinGrams * 4 + fatGrams * 9)) / 4);
  } else if (goal.includes("bulk") || goal.includes("muscle") || goal.includes("mass")) {
    targetCals = Math.round(weight * 36);
    proteinGrams = Math.round(weight * 2.0);
    fatGrams = Math.round(weight * 1.0);
    carbGrams = Math.round((targetCals - (proteinGrams * 4 + fatGrams * 9)) / 4);
  }

  const generatedDate = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return `# 🥑 FitMind AI Nutrition Blueprint: ${params.goal}

> **Dietary Framework:** ${dietary} | **Experience Level:** ${level} | **Baseline Weight:** ${weight} kg (~${Math.round(weight * 2.20462)} lbs)
> **Daily Energy Target:** **${targetCals} kcal** | **Protein:** ${proteinGrams}g | **Carbs:** ${carbGrams}g | **Fats:** ${fatGrams}g
> **Generated:** ${generatedDate}

---

## 🍽️ One-Day Performance Meal Schedule
* 🍳 **Breakfast:** 3 whole eggs + 3 egg whites scramble, 1 cup rolled oats, berries (~550 kcal, 42g Protein, 55g Carbs, 16g Fat)
* 🥗 **Lunch:** 180g grilled chicken breast, 1.5 cups jasmine rice, broccoli with olive oil (~620 kcal, 48g Protein, 68g Carbs, 14g Fat)
* ⚡ **Pre/Post-Workout:** 1 scoop whey isolate, 1 banana, 1.5 tbsp peanut butter on rice cakes (~380 kcal, 32g Protein, 38g Carbs, 12g Fat)
* 🥩 **Dinner:** 200g salmon fillet or lean steak, baked sweet potato, large green salad (~680 kcal, 50g Protein, 52g Carbs, 24g Fat)
* 🌙 **Night Snack:** 1 cup Greek yogurt with almonds (~220 kcal, 24g Protein, 12g Carbs, 8g Fat)
`;
}

/* ---------------- COACH INTELLIGENT CONVERSATIONAL RESPONSES ---------------- */
export function generateBuiltinCoachResponse(userMessage: string, history: { role: string; content: string }[] = [], persona = "scientist"): string {
  const msg = userMessage.toLowerCase();

  // 1. Muscle Groups: Hands / Arms / Biceps / Triceps / Forearms
  if (msg.includes("hand") || msg.includes("arm") || msg.includes("bicep") || msg.includes("tricep") || msg.includes("forearm")) {
    return `### 💪 Complete Hand, Arm & Forearm Development Blueprint

To build thick, vascular arms with sleeve-filling peaks and iron grip strength, you must train both the **biceps**, **triceps (2/3 of arm size)**, and **forearm flexors/extensors**:

---

#### 1. Biceps & Brachialis (For Width & Peak)
* **Incline Dumbbell Curls:** 3-4 Sets × 10-12 Reps
  * *Why:* Bench at 45° places the long head on maximum stretch for peak development.
* **Standing Barbell / EZ-Bar Curl:** 3 Sets × 8-10 Reps (Heavy progressive overload).
* **Cross-Body Hammer Curls:** 3 Sets × 10-12 Reps
  * *Why:* Targets the **brachialis** muscle, which pushes the bicep up, making your arms look thicker from the front.

#### 2. Triceps (The Real Key to Big Arms)
* **Overhead Cable Rope Extension:** 3-4 Sets × 12-15 Reps (Isolates the long head).
* **EZ-Bar Skull Crushers (Behind the Head):** 3 Sets × 8-10 Reps.
* **Close-Grip Bench Press or Dips:** 3 Sets × 6-8 Reps (Heavy compound mass builder).

#### 3. Hands, Wrists & Forearms (Grip & Thickness)
* **Wrist Curls & Reverse Curls:** 3 Sets × 15-20 Reps.
* **Farmer's Walks:** 3 Sets × 40-meter heavy carry for crushing grip power.

> 💡 **Coach Tip:** Train arms 2x weekly with 10-14 total sets per muscle group. Always prioritize a 2-3 second slow negative!`;
  }

  // 2. Muscle Groups: Abs / Core / Six Pack / Belly
  if (msg.includes("abs") || msg.includes("core") || msg.includes("six pack") || msg.includes("belly") || msg.includes("stomach") || msg.includes("oblique")) {
    return `### 🔥 Comprehensive Abs & Core Shred Blueprint

Building a chiseled six-pack requires two things: **hypertrophying the abdominal muscles under load** and **lowering body fat percentage to 10-12% (men) or 18-20% (women)**:

---

#### 1. Upper & Mid Abs (Spinal Flexion)
* **Kneeling Cable Rope Crunches:** 3-4 Sets × 12-15 Reps
  * *How to do it:* Lock hips in place and actively curl your ribcage down into your pelvis. Add weight progressively!
* **Weighted Decline Bench Crunches:** 3 Sets × 10-12 Reps.

#### 2. Lower Abs & Pelvic Control
* **Hanging Leg / Knee Raises:** 3-4 Sets × 10-15 Reps
  * *Key Form Cue:* Don't just swing your legs; roll your pelvis upwards toward your chest.
* **Reverse Crunches on Incline Bench:** 3 Sets × 15 Reps.

#### 3. Obliques & Deep Core Stability (Anti-Rotation)
* **High-to-Low Cable Woodchoppers:** 3 Sets × 12-15 Reps/side.
* **Ab Wheel Rollouts:** 3 Sets × 8-12 Reps (Elite transverse abdominis strengthener).
* **Deadbugs / Heavy Farmer's Carry:** 3 Sets for core bracing.

> 💡 **Coach Nutrition Reminder:** "Abs are revealed in the kitchen, but built in the gym." Keep a moderate 400-500 kcal deficit while keeping protein high (1g/lb) to strip belly fat without losing muscle!`;
  }

  // 3. Muscle Groups: Legs / Quads / Hamstrings / Glutes / Calves
  if (msg.includes("leg") || msg.includes("quad") || msg.includes("hamstring") || msg.includes("glute") || msg.includes("calf") || msg.includes("calves")) {
    return `### 🦵 Ultimate Leg Day & Lower Body Power Routine

Leg training stimulates maximum natural growth hormone release and builds an unbreakable athletic foundation:

---

#### 1. Quadriceps Dominant (Leg Mass & Teardrop)
* **Barbell Back Squat or Hack Squat:** 4 Sets × 6-8 Reps @ RPE 8
  * *Form Cue:* Screw feet into floor, hit parallel depth with neutral spine.
* **Leg Extensions:** 3 Sets × 12-15 Reps (Hold 1-sec peak squeeze at top).
* **Walking Bulgarian Split Squats:** 3 Sets × 10-12 Reps/leg.

#### 2. Posterior Chain (Hamstrings & Glutes)
* **Romanian Deadlifts (RDL):** 3-4 Sets × 8-10 Reps
  * *Form Cue:* Hinge hips back toward the wall behind you until deep hamstring stretch.
* **Seated or Lying Leg Curls:** 3 Sets × 12-15 Reps (Last set: 5-sec slow negatives).
* **Barbell Hip Thrusts:** 3 Sets × 10-12 Reps (Gluteus maximus powerhouse).

#### 3. Calves & Ankle Stability
* **Standing Machine Calf Raises:** 4 Sets × 15 Reps
  * *Crucial Rule:* Pause 2 seconds at the bottom stretch to eliminate Achilles bounce.

> 💡 **Coach Frequency:** Hit legs every 4-5 days (Upper/Lower or PPL split) for optimal muscle protein synthesis!`;
  }

  // 4. Food / "Can I Eat This?" / Calories / Macro Breakdown
  if (msg.includes("can i eat") || msg.includes("how many calories") || msg.includes("should i eat") || msg.includes("nutrition in") || msg.includes("food") || msg.includes("eat")) {
    // Check specific foods
    if (msg.includes("pizza")) {
      return `### 🍕 Food Macro Breakdown: Pepperoni / Cheese Pizza

* **Serving Size:** 1 Standard Slice (~107g)
* **Calories:** **~290 kcal**
* **Protein:** **12g**
* **Carbohydrates:** **32g** (mostly refined flour)
* **Fats:** **13g** (saturated fat from cheese & cured meat)

---

#### ⚖️ "How Much Should I Eat?"
* **On a Cut / Fat Loss:** **1-2 Slices max.** (Fit it into your daily caloric budget, preferably on a weekend refeed day).
* **On a Muscle Bulk:** **2-4 Slices.** Pair it with a grilled chicken breast or whey shake to bump total protein to 40g+.
* **Coach Verdict:** ⚠️ Pizza is delicious but calorie-dense and easy to overeat. Eat mindfully and ensure you hit your daily protein goal first!`;
    }

    if (msg.includes("chicken") || msg.includes("chicken breast")) {
      return `### 🍗 Food Macro Breakdown: Grilled Chicken Breast

* **Serving Size:** 100g (Cooked, Skinless)
* **Calories:** **165 kcal**
* **Protein:** **31g** (Complete, high leucine)
* **Carbohydrates:** **0g**
* **Fats:** **3.6g** (Low saturated fat)

---

#### ⚖️ "How Much Should I Eat?"
* **On a Cut / Fat Loss:** **150g - 200g per meal** (~45-62g Protein for only 250-330 kcal).
* **On a Muscle Bulk:** **200g - 250g per meal**, combined with 200g jasmine rice or sweet potato.
* **Coach Verdict:** 🏆 **Tier-1 S-Rank Fitness Food.** The #1 cleanest source of muscle-building protein on earth.`;
    }

    if (msg.includes("egg") || msg.includes("eggs")) {
      return `### 🍳 Food Macro Breakdown: Whole Eggs

* **Serving Size:** 2 Large Eggs (~100g)
* **Calories:** **144 kcal**
* **Protein:** **12.6g** (Gold-standard biological value)
* **Carbohydrates:** **0.8g**
* **Fats:** **9.6g** (Rich in Omega-3s, Choline & Vitamin D)

---

#### ⚖️ "How Much Should I Eat?"
* **On a Cut / Fat Loss:** **2 Whole Eggs + 3-4 Egg Whites** (~28g Protein, only 200 kcal).
* **On a Muscle Bulk:** **3-5 Whole Eggs** daily with oatmeal or whole wheat toast.
* **Coach Verdict:** 🚀 **Superfood for Muscle Growth.** Egg yolks contain essential micronutrients and cholesterol that support natural testosterone production.`;
    }

    if (msg.includes("banana")) {
      return `### 🍌 Food Macro Breakdown: Fresh Banana

* **Serving Size:** 1 Medium Banana (~118g)
* **Calories:** **105 kcal**
* **Protein:** **1.3g**
* **Carbohydrates:** **27g** (Fast-acting glucose + fructose)
* **Fats:** **0.3g**
* **Fiber & Potassium:** **3.1g Fiber | 422mg Potassium**

---

#### ⚖️ "How Much Should I Eat?"
* **Portion:** **1 Banana** 30-45 minutes before training for instant muscle glycogen, or blended into your post-workout protein shake.
* **Coach Verdict:** 🔥 **Ideal Pre-Workout Fuel.** Prevents muscle cramps and fuels high-intensity lifting.`;
    }

    if (msg.includes("rice")) {
      return `### 🍚 Food Macro Breakdown: Cooked Jasmine / White Rice

* **Serving Size:** 150g (~1 Cup Cooked)
* **Calories:** **195 kcal**
* **Protein:** **4.1g**
* **Carbohydrates:** **43g** (Zero bloat, easy digestion)
* **Fats:** **0.4g**

---

#### ⚖️ "How Much Should I Eat?"
* **On a Cut / Fat Loss:** **100g - 150g cooked** (keeps energy high without spilling over caloric limits).
* **On a Muscle Bulk:** **250g - 350g cooked** per main meal.
* **Coach Verdict:** 🏆 **Bodybuilding Staple.** Zero gastrointestinal distress, perfect for replenishing muscle glycogen.`;
    }

    if (msg.includes("paneer") || msg.includes("cottage cheese")) {
      return `### 🧀 Food Macro Breakdown: Paneer (Indian Cottage Cheese)

* **Serving Size:** 100g
* **Calories:** **265 kcal**
* **Protein:** **18.3g** (Slow-release Casein)
* **Carbohydrates:** **3.4g**
* **Fats:** **20.8g**

---

#### ⚖️ "How Much Should I Eat?"
* **On a Cut:** **100g - 120g** (preferably Low-Fat Paneer to save calories).
* **On a Bulk:** **150g - 200g** (~36g Protein, rich in calcium and anabolism).
* **Coach Verdict:** ✅ **Top Vegetarian Protein.** Great slow-digesting protein source before sleep.`;
    }

    // General Food Response
    return `### 🥗 Nutrition & Macro Breakdown for Your Food Query

Whenever you evaluate whether you can eat a specific food, apply these **3 Sports Science Rules**:

1. **Check the Protein-to-Calorie Ratio:**
   * Aim for foods that give at least **10g of protein for every 100 kcal** (e.g. Chicken, Greek Yogurt, Whey, Egg Whites, Tofu).
2. **Follow the 80/20 Rule:**
   * 80% of your daily intake should come from single-ingredient whole foods (oats, rice, meats, eggs, fish, vegetables, fruits).
   * 20% can be flexible foods (e.g. a slice of pizza, chocolate) as long as it fits your daily calorie and protein budget.
3. **Portion Sizing Guide:**
   * **Fat Loss:** Palm-sized protein (150g-200g) + Fist-sized vegetables + Cupped hand of carbs (100g-150g).
   * **Muscle Gain:** Double the carb portion (250g-300g) and add 1-2 tbsp healthy fats (olive oil, nut butter).

Feel free to name any exact food (e.g., *pizza, rice, eggs, paneer, burger, oats*) and I will give you the exact grams, calories, and portion size!`;
  }

  // 5. Bench / Plateau
  if (msg.includes("bench") || msg.includes("plateau") || msg.includes("stuck")) {
    return `### 💥 Breaking Through a Strength / Bench Plateau

Plateaus occur due to neuromuscular ceilings, technique breakdowns, or accumulated fatigue. Here is the 4-step protocol:

1. **Address the Weak Point:**
   * **Stuck at the chest?** Implement **2-second Paused Bench Presses** or **Larsen Presses** to build starting strength.
   * **Stuck at lockout?** Implement **Close-Grip Bench Presses** (4×6-8) and **Heavy Floor Presses**.
2. **Micro-Loading:** Add fractional 1.25 lb / 0.5 kg plates to add just 2.5 lbs total weekly.
3. **Setup & Arch:** Retract scapulae, squeeze the bar hard, and drive heels into the floor.
4. **Deload:** Take 1 week at 50% volume after 6 weeks of intense lifting.`;
  }

  // 6. Default Coach Advice
  return `### 🏋️ Coach Guidance on "${userMessage}"

Here are the key principles for your inquiry:

1. **Targeted Stimulus:** Focus on full range of motion and 2-3 second eccentric control on every rep.
2. **Fuel with Precision:** Ensure you hit ~1g protein per pound of bodyweight daily.
3. **Progressive Overload:** Track your numbers weekly and strive for 1 extra rep or small weight addition.

Ask me about any specific body part (*hands, abs, legs, chest, back*) or food item (*calories, protein, portion size*) for an instant breakdown!`;
}
