//#region node_modules/.nitro/vite/services/ssr/assets/carbon-Jmgo3OCS.js
var FACTORS = {
	car_km: .192,
	bike_km: 0,
	walk_km: 0,
	bus_km: .105,
	train_km: .041,
	flight_km: .255,
	electricity_kwh: .475,
	diet: {
		vegan: 1.5,
		vegetarian: 1.9,
		mixed: 3.3,
		meat: 5.6
	},
	plastic_kg: 6,
	paper_kg: 1.04,
	recycling_credit_kg: -.5,
	water_l: 344e-6
};
function calculate(input) {
	const transport_kg = input.car_km * FACTORS.car_km + input.bus_km * FACTORS.bus_km + input.train_km * FACTORS.train_km + input.flight_km * FACTORS.flight_km;
	const electricity_kg = input.electricity_kwh * FACTORS.electricity_kwh;
	const food_kg = FACTORS.diet[input.diet] ?? FACTORS.diet.mixed;
	const waste_kg = Math.max(0, input.plastic_kg * FACTORS.plastic_kg + input.paper_kg * FACTORS.paper_kg + input.recycling_kg * FACTORS.recycling_credit_kg);
	const water_kg = input.water_l * FACTORS.water_l;
	const total_kg = transport_kg + electricity_kg + food_kg + waste_kg + water_kg;
	return {
		transport_kg: round(transport_kg),
		electricity_kg: round(electricity_kg),
		food_kg: round(food_kg),
		waste_kg: round(waste_kg),
		water_kg: round(water_kg),
		total_kg: round(total_kg)
	};
}
function round(n) {
	return Math.round(n * 100) / 100;
}
function levelFromPoints(points) {
	const thresholds = [
		0,
		100,
		250,
		500,
		1e3,
		1800,
		3e3,
		5e3
	];
	let level = 1;
	for (let i = 0; i < thresholds.length; i++) if (points >= thresholds[i]) level = i + 1;
	const next = thresholds[level] ?? thresholds[thresholds.length - 1];
	const prev = thresholds[level - 1] ?? 0;
	const pct = next === prev ? 100 : Math.min(100, Math.round((points - prev) / (next - prev) * 100));
	return {
		level,
		nextThreshold: next,
		prevThreshold: prev,
		progressPct: pct
	};
}
var ACHIEVEMENT_DEFS = [
	{
		code: "first_log",
		title: "First Carbon Check",
		description: "Logged your very first day",
		icon: "sparkles"
	},
	{
		code: "week_streak",
		title: "One Week Streak",
		description: "Logged 7 days in a row",
		icon: "flame"
	},
	{
		code: "below_avg",
		title: "Below Average",
		description: "A day under the global average",
		icon: "leaf"
	},
	{
		code: "eco_warrior",
		title: "Eco Warrior",
		description: "Reached level 4",
		icon: "shield"
	},
	{
		code: "carbon_saver",
		title: "Carbon Saver",
		description: "Cut emissions vs your baseline",
		icon: "trending-down"
	},
	{
		code: "goal_setter",
		title: "Goal Setter",
		description: "Created your first goal",
		icon: "target"
	}
];
//#endregion
export { calculate as n, levelFromPoints as r, ACHIEVEMENT_DEFS as t };
