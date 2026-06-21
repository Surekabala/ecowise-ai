import { l as createServerFn } from "./esm-9EjmF9OT.mjs";
import { t as createServerRpc } from "./createServerRpc-TAUNrjZd.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-Dpn8S0gM.mjs";
import { i as objectType, n as enumType, r as numberType } from "../_libs/zod.mjs";
import { n as calculate } from "./carbon-Jmgo3OCS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/log-day.functions-picAfDnZ.js
var Input = objectType({
	car_km: numberType().min(0).max(2e3),
	bike_km: numberType().min(0).max(500),
	walk_km: numberType().min(0).max(100),
	bus_km: numberType().min(0).max(500),
	train_km: numberType().min(0).max(2e3),
	flight_km: numberType().min(0).max(2e4),
	electricity_kwh: numberType().min(0).max(500),
	diet: enumType([
		"vegan",
		"vegetarian",
		"mixed",
		"meat"
	]),
	plastic_kg: numberType().min(0).max(50),
	paper_kg: numberType().min(0).max(50),
	recycling_kg: numberType().min(0).max(100),
	water_l: numberType().min(0).max(2e3)
});
var logDay_createServerFn_handler = createServerRpc({
	id: "9550e6caf09e393166c2105f4925700f6ef3bddcaae6e93c3fda8875a9251a35",
	name: "logDay",
	filename: "src/lib/log-day.functions.ts"
}, (opts) => logDay.__executeServer(opts));
var logDay = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => Input.parse(d)).handler(logDay_createServerFn_handler, async ({ data, context }) => {
	const { supabase, userId } = context;
	const breakdown = calculate(data);
	const { data: inserted, error } = await supabase.from("carbon_records").insert({
		user_id: userId,
		...breakdown,
		details: data
	}).select().single();
	if (error) throw new Error(error.message);
	const { data: profile } = await supabase.from("profiles").select("*").eq("id", userId).single();
	let earned = 10;
	if (breakdown.total_kg < 13) earned += 15;
	if (breakdown.total_kg < 13 / 2) earned += 25;
	const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const yesterday = (/* @__PURE__ */ new Date(Date.now() - 864e5)).toISOString().slice(0, 10);
	let newStreak = profile?.streak_days ?? 0;
	if (profile?.last_log_date === today) {} else if (profile?.last_log_date === yesterday) newStreak += 1;
	else newStreak = 1;
	const newPoints = (profile?.eco_points ?? 0) + earned;
	await supabase.from("profiles").update({
		eco_points: newPoints,
		streak_days: newStreak,
		last_log_date: today
	}).eq("id", userId);
	const toAward = [];
	const { count } = await supabase.from("carbon_records").select("*", {
		count: "exact",
		head: true
	}).eq("user_id", userId);
	if ((count ?? 0) === 1) toAward.push({
		code: "first_log",
		title: "First Carbon Check",
		description: "Logged your very first day",
		icon: "sparkles"
	});
	if (newStreak >= 7) toAward.push({
		code: "week_streak",
		title: "One Week Streak",
		description: "Logged 7 days in a row",
		icon: "flame"
	});
	if (breakdown.total_kg < 13) toAward.push({
		code: "below_avg",
		title: "Below Average",
		description: "A day under the global average",
		icon: "leaf"
	});
	for (const a of toAward) await supabase.from("achievements").insert({
		user_id: userId,
		...a
	}).then(() => {}, () => {});
	return {
		record: inserted,
		earned,
		newPoints,
		newStreak,
		awarded: toAward
	};
});
//#endregion
export { logDay_createServerFn_handler };
