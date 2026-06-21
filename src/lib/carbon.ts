// Carbon emission factors (approximate, kg CO2e per unit).
// Sources: UK DEFRA 2023, EPA, IPCC averages.

export const FACTORS = {
  // Transport (per km)
  car_km: 0.192,
  bike_km: 0,
  walk_km: 0,
  bus_km: 0.105,
  train_km: 0.041,
  flight_km: 0.255,
  // Electricity (per kWh, global avg)
  electricity_kwh: 0.475,
  // Food (per day by diet)
  diet: {
    vegan: 1.5,
    vegetarian: 1.9,
    mixed: 3.3,
    meat: 5.6,
  } as Record<"vegan" | "vegetarian" | "mixed" | "meat", number>,
  // Waste (per kg)
  plastic_kg: 6.0,
  paper_kg: 1.04,
  recycling_credit_kg: -0.5,
  // Water (per liter — embedded energy)
  water_l: 0.000344,
};

export type CalculatorInput = {
  car_km: number;
  bike_km: number;
  walk_km: number;
  bus_km: number;
  train_km: number;
  flight_km: number;
  electricity_kwh: number;
  diet: keyof typeof FACTORS.diet;
  plastic_kg: number;
  paper_kg: number;
  recycling_kg: number;
  water_l: number;
};

export type CalculatorBreakdown = {
  transport_kg: number;
  electricity_kg: number;
  food_kg: number;
  waste_kg: number;
  water_kg: number;
  total_kg: number;
};

export function calculate(input: CalculatorInput): CalculatorBreakdown {
  const transport_kg =
    input.car_km * FACTORS.car_km +
    input.bus_km * FACTORS.bus_km +
    input.train_km * FACTORS.train_km +
    input.flight_km * FACTORS.flight_km;
  const electricity_kg = input.electricity_kwh * FACTORS.electricity_kwh;
  const food_kg = FACTORS.diet[input.diet] ?? FACTORS.diet.mixed;
  const waste_kg = Math.max(
    0,
    input.plastic_kg * FACTORS.plastic_kg +
      input.paper_kg * FACTORS.paper_kg +
      input.recycling_kg * FACTORS.recycling_credit_kg,
  );
  const water_kg = input.water_l * FACTORS.water_l;
  const total_kg = transport_kg + electricity_kg + food_kg + waste_kg + water_kg;
  return {
    transport_kg: round(transport_kg),
    electricity_kg: round(electricity_kg),
    food_kg: round(food_kg),
    waste_kg: round(waste_kg),
    water_kg: round(water_kg),
    total_kg: round(total_kg),
  };
}

function round(n: number) { return Math.round(n * 100) / 100; }

// National daily average ~ 13 kg CO2 per person (US ~ 44, EU ~ 22, India ~ 5).
export const GLOBAL_DAILY_AVG = 13;

export function levelFromPoints(points: number) {
  // 1 -> 0, 2 -> 100, 3 -> 250, 4 -> 500, 5 -> 1000...
  const thresholds = [0, 100, 250, 500, 1000, 1800, 3000, 5000];
  let level = 1;
  for (let i = 0; i < thresholds.length; i++) if (points >= thresholds[i]) level = i + 1;
  const next = thresholds[level] ?? thresholds[thresholds.length - 1];
  const prev = thresholds[level - 1] ?? 0;
  const pct = next === prev ? 100 : Math.min(100, Math.round(((points - prev) / (next - prev)) * 100));
  return { level, nextThreshold: next, prevThreshold: prev, progressPct: pct };
}

export const ACHIEVEMENT_DEFS = [
  { code: "first_log", title: "First Carbon Check", description: "Logged your very first day", icon: "sparkles" },
  { code: "week_streak", title: "One Week Streak", description: "Logged 7 days in a row", icon: "flame" },
  { code: "below_avg", title: "Below Average", description: "A day under the global average", icon: "leaf" },
  { code: "eco_warrior", title: "Eco Warrior", description: "Reached level 4", icon: "shield" },
  { code: "carbon_saver", title: "Carbon Saver", description: "Cut emissions vs your baseline", icon: "trending-down" },
  { code: "goal_setter", title: "Goal Setter", description: "Created your first goal", icon: "target" },
];
