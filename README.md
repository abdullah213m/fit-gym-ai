# ⚡ FitGym.AI — Intelligent Fitness & Sports Science Platform

<p align="center">
  <strong>An all-in-one AI strength coach, sports nutritionist, exercise biomechanics directory, and gym utility suite.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/AI_Engine-Gemini_&_Sports_Science-FF5722" alt="AI Engine" />
  <img src="https://img.shields.io/badge/Tests-9%20Passed-22C55E" alt="Tests" />
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License" />
</p>

---

## 🌟 Key Highlights & Features

### 🏋️ 1. AI Periodized Program Generator
- Generates comprehensive weekly workout splits (**Push-Pull-Legs**, **Upper-Lower**, **Full Body**, **Body-Part Splits**, or **HIIT/Conditioning**).
- Includes exact working sets, rep ceilings, RPE intensity targets, rest periods, warm-up protocols, and progression rules.
- Filter by experience level, available equipment (Full gym, Barbell, Dumbbells, Bodyweight), session duration, and injury/mobility modifications.
- **Plan Actions**: Save to local library, copy Markdown, print/export to PDF, or start interactive Live Workout Mode.

### 💪 2. Interactive Exercise Directory & Form Cues
- Browse and search exercises targeted by body part:
  - **🦾 Hands & Arms**: Incline Dumbbell Curls, Overhead Cable Extensions, Skull Crushers, Hammer Curls, Wrist Rollers & Forearms.
  - **🔥 Abs & Core**: Kneeling Cable Rope Crunches, Hanging Leg/Knee Raises, Cable Woodchoppers, Ab Wheel Rollouts.
  - **🦵 Legs & Glutes**: Barbell Back Squats, Romanian Deadlifts (RDLs), Bulgarian Split Squats, Leg Extensions, Standing Calf Raises.
  - **🛡️ Chest & Pecs**, **🦅 Back & Lats**, and **⚡ Shoulders & Delts**.
- Detailed biomechanical cues (*"Do This"*) and critical mistakes to avoid (*"Don't Do This"*).

### 🥑 3. Macro & Food Calorie Analyzer ("Can I Eat This?")
- Instant lookup for everyday fitness staples and cheat foods (Chicken Breast, Eggs, Salmon, Rice, Oats, Pizza, Paneer, Bananas, etc.).
- Complete nutritional breakdown: **Calories**, **Protein (g)**, **Carbohydrates (g)**, **Fats (g)**, and **Fiber (g)**.
- **Portion Sizing Guide**: Tells you exactly how much to eat for **Fat Loss / Cutting** vs. **Muscle Bulking**.
- **Interactive Serving Multiplier**: Scale portion sizes in real time from 0.5× to 4×.

### 💬 4. 24/7 Conversational AI Coach
- Real-time coaching answers for strength plateaus, deload protocols, injury management, and meal timing.
- **Voice Audio Output**: Uses the Web Speech API so you can listen to coach instructions hands-free during gym sessions.
- Export chat transcripts as `.txt` files.

### 🛠️ 5. 4-in-1 Gym Utility Suite
1. **1RM (One Rep Max) & Strength Standards**: Brzycki & Epley algorithms with 50%–95% load breakdown.
2. **TDEE & Macro Calculator**: Mifflin-St Jeor equation for cutting (-500 kcal), maintenance, and bulking (+350 kcal).
3. **Barbell Plate Loader**: Visual Olympic sleeve loading math for 45lb/20kg and 35lb/15kg bars.
4. **Rest Interval & HIIT Timer**: Circular countdown stopwatch with audio chimes.

### 🚀 6. Live Workout Mode & Saved Library
- Interactive live tracking checklist to log sets as you complete them at the gym.
- Completing a set automatically starts an inter-set rest timer with audible notifications.
- Offline-ready saved routines library with search and delete.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Lucide React, Shadcn/Radix UI components
- **AI Intelligence**: Multi-tier architecture (Google Gemini API + Built-in offline Sports Science Engine)
- **Testing**: Vitest, React Testing Library
- **Storage**: Browser LocalStorage for persistence

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- npm / yarn / bun

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/abdullah213m/fit-gym-ai.git
   cd fit-gym-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:8080](http://localhost:8080) in your browser.

4. **Run Unit Tests**:
   ```bash
   npm test
   ```

5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📜 License
This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
