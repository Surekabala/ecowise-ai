import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

const InputSchema = z.object({
  recordIds: z.array(z.string()).optional(),
});

type Recommendation = {
  title: string;
  description: string;
  impactKgPerWeek: number;
  savingsUsdPerMonth: number;
  difficulty: "easy" | "medium" | "hard";
  category: "transport" | "electricity" | "food" | "waste" | "water" | "lifestyle";
};

export const generateRecommendations = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => InputSchema.parse(d ?? {}))
  .handler(async ({ context }) => {
    const { supabase, userId } = context;

    const { data: records } = await supabase
      .from("carbon_records")
      .select("*")
      .eq("user_id", userId)
      .order("record_date", { ascending: false })
      .limit(14);

    if (!records || records.length === 0) {
      return {
        recommendations: [] as Recommendation[],
        summary: "Log at least one day to receive personalized AI recommendations.",
      };
    }

    const totals = records.reduce(
      (acc, r) => ({
        transport: acc.transport + Number(r.transport_kg),
        electricity: acc.electricity + Number(r.electricity_kg),
        food: acc.food + Number(r.food_kg),
        waste: acc.waste + Number(r.waste_kg),
        water: acc.water + Number(r.water_kg),
        total: acc.total + Number(r.total_kg),
      }),
      { transport: 0, electricity: 0, food: 0, waste: 0, water: 0, total: 0 },
    );

    const days = records.length;
    const avg = {
      transport: totals.transport / days,
      electricity: totals.electricity / days,
      food: totals.food / days,
      waste: totals.waste / days,
      water: totals.water / days,
      total: totals.total / days,
    };

    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      return fallbackRecs(avg);
    }

    const system = `You are an expert sustainability advisor. Return STRICT JSON only — no prose, no markdown.
Schema: { "summary": string, "recommendations": Array<{
  "title": string, "description": string,
  "impactKgPerWeek": number, "savingsUsdPerMonth": number,
  "difficulty": "easy"|"medium"|"hard",
  "category": "transport"|"electricity"|"food"|"waste"|"water"|"lifestyle"
}>}
Provide 4-6 specific, actionable recommendations targeted at the user's highest-emission categories.`;

    const user = `User's average daily emissions (kg CO2e) over last ${days} day(s):
- transport: ${avg.transport.toFixed(2)}
- electricity: ${avg.electricity.toFixed(2)}
- food: ${avg.food.toFixed(2)}
- waste: ${avg.waste.toFixed(2)}
- water: ${avg.water.toFixed(2)}
- total: ${avg.total.toFixed(2)}
Global daily average is ~13 kg.`;

    try {
      const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
          response_format: { type: "json_object" },
        }),
      });

      if (!res.ok) {
        console.error("AI gateway error", res.status, await res.text());
        return fallbackRecs(avg);
      }

      const json = await res.json();
      const content = json?.choices?.[0]?.message?.content ?? "{}";
      const parsed = JSON.parse(content);

      const out = {
        summary: String(parsed.summary ?? "Here are your personalized recommendations."),
        recommendations: (parsed.recommendations ?? []).slice(0, 6).map((r: Recommendation) => ({
          title: String(r.title ?? ""),
          description: String(r.description ?? ""),
          impactKgPerWeek: Number(r.impactKgPerWeek ?? 0),
          savingsUsdPerMonth: Number(r.savingsUsdPerMonth ?? 0),
          difficulty: (r.difficulty ?? "medium") as Recommendation["difficulty"],
          category: (r.category ?? "lifestyle") as Recommendation["category"],
        })),
      };

      await supabase.from("ai_recommendations").insert({
        user_id: userId,
        content: out,
      });

      return out;
    } catch (e) {
      console.error("AI generation failed", e);
      return fallbackRecs(avg);
    }
  });

function fallbackRecs(avg: { transport: number; electricity: number; food: number; waste: number; water: number; total: number }) {
  const recs: Recommendation[] = [];
  if (avg.transport > 5) recs.push({
    title: "Swap two car trips per week for transit",
    description: "Replacing two short car trips with bus or train cuts roughly 5–7 kg CO2e weekly.",
    impactKgPerWeek: 6, savingsUsdPerMonth: 40, difficulty: "easy", category: "transport",
  });
  if (avg.electricity > 4) recs.push({
    title: "Switch to LED + smart power strips",
    description: "Cut standby loads and lighting energy by ~30%.",
    impactKgPerWeek: 4, savingsUsdPerMonth: 12, difficulty: "easy", category: "electricity",
  });
  if (avg.food > 4) recs.push({
    title: "Try 3 plant-based dinners a week",
    description: "Lower meat-heavy meals reduce food emissions by ~25%.",
    impactKgPerWeek: 7, savingsUsdPerMonth: 25, difficulty: "medium", category: "food",
  });
  if (avg.waste > 2) recs.push({
    title: "Set up curbside recycling sort",
    description: "Sorting paper and plastics doubles recycling rates.",
    impactKgPerWeek: 3, savingsUsdPerMonth: 0, difficulty: "easy", category: "waste",
  });
  recs.push({
    title: "Walk or bike trips under 2 km",
    description: "Short trips are the highest-emission per km. Replace them when possible.",
    impactKgPerWeek: 2, savingsUsdPerMonth: 10, difficulty: "easy", category: "transport",
  });
  return {
    summary: `Your average is ${avg.total.toFixed(1)} kg CO2e/day. Focus on your top sources to make the biggest dent.`,
    recommendations: recs,
  };
}
