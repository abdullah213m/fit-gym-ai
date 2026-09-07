import {
  generateBuiltinWorkout,
  generateBuiltinNutrition,
  generateBuiltinCoachResponse,
  getStoredSettings,
  saveStoredSettings,
  type CoachSettings,
} from "./fitness-engine";

export type ChatMsg = { role: "user" | "assistant" | "system"; content: string };

export interface SavedPlan {
  id: string;
  title: string;
  type: "workout" | "nutrition";
  createdAt: string;
  content: string;
  meta?: Record<string, any>;
}

// Stored Plans LocalStorage helpers
export function getSavedPlans(): SavedPlan[] {
  try {
    const raw = localStorage.getItem("fitmind_saved_plans");
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to load saved plans", e);
  }
  return [];
}

export function savePlanToStorage(plan: Omit<SavedPlan, "id" | "createdAt">): SavedPlan {
  const existing = getSavedPlans();
  const newPlan: SavedPlan = {
    ...plan,
    id: `plan_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  const updated = [newPlan, ...existing];
  try {
    localStorage.setItem("fitmind_saved_plans", JSON.stringify(updated));
  } catch (e) {
    console.error("Failed to save plan", e);
  }
  return newPlan;
}

export function deleteSavedPlan(id: string): SavedPlan[] {
  const existing = getSavedPlans();
  const updated = existing.filter((p) => p.id !== id);
  try {
    localStorage.setItem("fitmind_saved_plans", JSON.stringify(updated));
  } catch (e) {
    console.error("Failed to delete plan", e);
  }
  return updated;
}

export { getStoredSettings, saveStoredSettings, type CoachSettings };

/**
 * Generate Workout or Nutrition Plan
 * Uses Google Gemini API if an API key is provided, or seamlessly falls back
 * to the built-in sports science AI engine.
 */
export async function generatePlan(payload: {
  kind: "workout" | "nutrition";
  goal: string;
  level: string;
  daysPerWeek?: number;
  equipment?: string;
  split?: string;
  duration?: string;
  targetFocus?: string;
  injuries?: string;
  dietary?: string;
  bodyWeightKg?: number;
}): Promise<string> {
  const settings = getStoredSettings();
  const apiKey = settings.apiKey?.trim();
  const model = settings.model || "gemini-2.0-flash";

  if (apiKey) {
    try {
      const systemPrompt =
        payload.kind === "nutrition"
          ? `You are FitMind AI, an elite sports nutritionist and performance coach. Return an exhaustive, scientific meal plan and macro breakdown formatted in beautiful GitHub markdown with tables, hydration, timing, and evidence-based supplement advice.`
          : `You are FitMind AI, an elite strength and conditioning specialist. Build a detailed weekly workout split with exercises, exact sets, rep ranges, RPE targets, rest intervals, warm-up protocols, and progression rules. Return in beautiful GitHub markdown.`;

      const userPrompt =
        payload.kind === "workout"
          ? `Create a customized workout program:
- Goal: ${payload.goal}
- Experience Level: ${payload.level}
- Weekly Split: ${payload.split || "Auto"}
- Days Per Week: ${payload.daysPerWeek ?? 4}
- Equipment: ${payload.equipment ?? "Full gym"}
- Session Duration: ${payload.duration ?? "45-60 min"}
- Target Muscle Focus: ${payload.targetFocus ?? "Balanced"}
- Injuries / Restrictions: ${payload.injuries ?? "None"}`
          : `Create a customized nutrition plan:
- Goal: ${payload.goal}
- Experience Level: ${payload.level}
- Dietary Preferences: ${payload.dietary ?? "No restrictions"}
- Estimated Body Weight: ${payload.bodyWeightKg ?? 75} kg`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  { text: systemPrompt + "\n\n" + userPrompt }
                ],
              },
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 2500,
            },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const generated = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (generated && generated.trim().length > 0) {
          return generated;
        }
      }
      console.warn("Gemini API call did not succeed, using built-in sports science engine fallback.");
    } catch (e) {
      console.warn("Gemini API error, falling back to built-in sports science engine:", e);
    }
  }

  // Built-in high-quality fallback engine
  // Simulate natural brief AI calculation delay
  await new Promise((resolve) => setTimeout(resolve, 600));

  if (payload.kind === "nutrition") {
    return generateBuiltinNutrition({
      goal: payload.goal,
      level: payload.level,
      dietary: payload.dietary,
      bodyWeightKg: payload.bodyWeightKg,
    });
  }

  return generateBuiltinWorkout({
    goal: payload.goal,
    level: payload.level,
    daysPerWeek: payload.daysPerWeek,
    equipment: payload.equipment,
    split: payload.split,
    duration: payload.duration,
    targetFocus: payload.targetFocus,
    injuries: payload.injuries,
  });
}

/**
 * Stream conversational chat messages
 * Direct Gemini API with SSE streaming when API key is provided,
 * or smooth simulated streaming with the built-in fitness coach engine.
 */
export async function streamChat(opts: {
  messages: ChatMsg[];
  onDelta: (s: string) => void;
  signal?: AbortSignal;
}): Promise<void> {
  const settings = getStoredSettings();
  const apiKey = settings.apiKey?.trim();
  const model = settings.model || "gemini-2.0-flash";
  const persona = settings.persona || "scientist";

  const personaPrompts: Record<string, string> = {
    scientist: "You are FitMind AI, an evidence-based sports scientist and exercise physiologist. Use precise data, biomechanical cues, and actionable programming advice.",
    drill: "You are Coach Iron, an intense, no-excuses, highly motivating fitness trainer. Push the user to work harder, demand discipline, and celebrate hard-earned gains!",
    mentor: "You are FitMind AI, a supportive, empathetic, and holistic health and wellness guide. Encourage the user, focus on sustainable lifestyle habits and mindset.",
    bodybuilder: "You are an experienced golden-era bodybuilding coach. Focus on mind-muscle connection, strict form, maximum hypertrophy, high protein intake, and aesthetic sculpting.",
  };

  const systemInstruction = personaPrompts[persona] || personaPrompts.scientist;

  // Try Gemini API if key is present
  if (apiKey) {
    try {
      const contents = opts.messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));

      // Prepend system prompt if needed
      if (contents.length > 0) {
        contents[0].parts[0].text = `[SYSTEM INSTRUCTION: ${systemInstruction}]\n\n` + contents[0].parts[0].text;
      }

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents,
            generationConfig: {
              temperature: 0.8,
              maxOutputTokens: 1500,
            },
          }),
          signal: opts.signal,
        }
      );

      if (response.ok && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith("data: ")) {
              const jsonStr = trimmed.substring(6).trim();
              if (jsonStr === "[DONE]") continue;
              try {
                const parsed = JSON.parse(jsonStr);
                const text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (text) {
                  opts.onDelta(text);
                }
              } catch {
                // Ignore parse errors on partial chunks
              }
            }
          }
        }
        return;
      }
    } catch (e) {
      if ((e as Error)?.name === "AbortError") throw e;
      console.warn("Gemini streaming failed, falling back to built-in coach:", e);
    }
  }

  // Built-in intelligent coach streaming simulation
  const lastUserMsg = [...opts.messages].reverse().find((m) => m.role === "user")?.content || "Help me get fit";
  const reply = generateBuiltinCoachResponse(lastUserMsg, opts.messages, persona);

  // Stream in realistic chunks for satisfying UI feedback
  const chunkSize = 14;
  for (let i = 0; i < reply.length; i += chunkSize) {
    if (opts.signal?.aborted) return;
    const chunk = reply.slice(i, i + chunkSize);
    opts.onDelta(chunk);
    await new Promise((r) => setTimeout(r, 18));
  }
}

/**
 * Health check for custom Gemini API key
 */
export async function testGeminiApiKey(apiKey: string, model = "gemini-2.0-flash"): Promise<{ success: boolean; message: string }> {
  if (!apiKey.trim()) {
    return { success: false, message: "API key cannot be empty" };
  }
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey.trim()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: "Hello coach, reply with 1 word: Ready." }] }],
      }),
    });
    if (res.ok) {
      return { success: true, message: "Connected successfully to Google Gemini AI!" };
    }
    const err = await res.json().catch(() => ({}));
    return { success: false, message: err?.error?.message || `API error (${res.status})` };
  } catch (e) {
    return { success: false, message: e instanceof Error ? e.message : "Network error" };
  }
}
