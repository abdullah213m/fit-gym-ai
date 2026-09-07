// Generate a structured workout/nutrition plan via Lovable AI Gateway
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const body = await req.json();
    const { goal, level, daysPerWeek, equipment, dietary, kind } = body ?? {};

    if (!goal || !level || !kind) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const systemPrompt = kind === "nutrition"
      ? `You are FitMind AI, a precise nutrition coach. Return a one-day meal plan tailored to the user. Use clear markdown with sections: Overview, Macro Targets (calories, protein, carbs, fat), Meals (Breakfast, Lunch, Dinner, Snack — each with ingredients & approx kcal), Hydration, Tips. Be specific and realistic.`
      : `You are FitMind AI, an elite strength & conditioning coach. Build a weekly workout plan tailored to the user. Use clear markdown with sections: Overview, Weekly Split, Day-by-day workouts (warm-up, main lifts with sets x reps & RPE, accessories, finisher, cooldown), Progression Notes, Recovery. Be specific and motivating but concise.`;

    const userPrompt = `Goal: ${goal}
Experience level: ${level}
${kind === "workout" ? `Days per week: ${daysPerWeek ?? 4}\nEquipment: ${equipment ?? "full gym"}` : `Dietary preferences: ${dietary ?? "no restrictions"}`}

Generate the plan now.`;

    const resp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.8,
        max_tokens: 2048,
      }),
    });

    if (!resp.ok) {
      const t = await resp.text();
      console.error("AI gateway error", resp.status, t);
      const friendly = resp.status === 429
        ? "Rate limit exceeded. Please try again in a moment."
        : resp.status === 402
        ? "AI credits exhausted. Please add funds in Settings > Workspace > Usage."
        : `AI error (${resp.status}).`;
      return new Response(JSON.stringify({ error: friendly }), {
        status: resp.status, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await resp.json();
    const text = data?.choices?.[0]?.message?.content ?? "";

    return new Response(JSON.stringify({ plan: text }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-plan error", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
