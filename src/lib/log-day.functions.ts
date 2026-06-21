import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";
import { calculate, GLOBAL_DAILY_AVG, type CalculatorInput } from "./carbon";

const Input = z.object({
  car_km: z.number().min(0).max(2000),
  bike_km: z.number().min(0).max(500),
  walk_km: z.number().min(0).max(100),
  bus_km: z.number().min(0).max(500),
  train_km: z.number().min(0).max(2000),
  flight_km: z.number().min(0).max(20000),
  electricity_kwh: z.number().min(0).max(500),
  diet: z.enum(["vegan", "vegetarian", "mixed", "meat"]),
  plastic_kg: z.number().min(0).max(50),
  paper_kg: z.number().min(0).max(50),
  recycling_kg: z.number().min(0).max(100),
  water_l: z.number().min(0).max(2000),
});

export const logDay = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const breakdown = calculate(data as CalculatorInput);

    const { data: inserted, error } = await supabase
      .from("carbon_records")
      .insert({
        user_id: userId,
        ...breakdown,
        details: data,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);

    // Gamification: points + streak + achievements
    const { data: profile } = await supabase.from("profiles").select("*").eq("id", userId).single();

    // Award points: baseline 10, +bonus if under global avg
    let earned = 10;
    if (breakdown.total_kg < GLOBAL_DAILY_AVG) earned += 15;
    if (breakdown.total_kg < GLOBAL_DAILY_AVG / 2) earned += 25;

    // Streak
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    let newStreak = profile?.streak_days ?? 0;
    if (profile?.last_log_date === today) {
      // already logged today; no streak change
    } else if (profile?.last_log_date === yesterday) {
      newStreak += 1;
    } else {
      newStreak = 1;
    }

    const newPoints = (profile?.eco_points ?? 0) + earned;

    await supabase
      .from("profiles")
      .update({ eco_points: newPoints, streak_days: newStreak, last_log_date: today })
      .eq("id", userId);

    // Achievements
    const toAward: { code: string; title: string; description: string; icon: string }[] = [];
    const { count } = await supabase
      .from("carbon_records")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId);
    if ((count ?? 0) === 1) toAward.push({ code: "first_log", title: "First Carbon Check", description: "Logged your very first day", icon: "sparkles" });
    if (newStreak >= 7) toAward.push({ code: "week_streak", title: "One Week Streak", description: "Logged 7 days in a row", icon: "flame" });
    if (breakdown.total_kg < GLOBAL_DAILY_AVG) toAward.push({ code: "below_avg", title: "Below Average", description: "A day under the global average", icon: "leaf" });

    for (const a of toAward) {
      await supabase.from("achievements").insert({ user_id: userId, ...a }).then(() => {}, () => {});
    }

    return { record: inserted, earned, newPoints, newStreak, awarded: toAward };
  });
