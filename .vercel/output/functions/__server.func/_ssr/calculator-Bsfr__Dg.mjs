import { i as __toESM } from "../_runtime.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./esm-9EjmF9OT.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-Dpn8S0gM.mjs";
import { i as objectType, n as enumType, r as numberType } from "../_libs/zod.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { m as require_react, p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { n as Label, t as Input$1 } from "./label-N2deYTEC.mjs";
import { t as Button } from "./button-PJVP9td7.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { A as Bus, O as Car, S as Droplets, b as Footprints, c as TrainFront, j as Bike, p as Plane, r as Utensils, s as Trash2, t as Zap, u as Sparkles, w as Circle } from "../_libs/lucide-react.mjs";
import { n as RadioGroupIndicator, r as RadioGroupItem$1, t as RadioGroup$1 } from "../_libs/@radix-ui/react-radio-group+[...].mjs";
import { n as useServerFn, t as createSsrRpc } from "./createSsrRpc-Bod76Q1f.mjs";
import { n as calculate } from "./carbon-Jmgo3OCS.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/calculator-Bsfr__Dg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RadioGroup = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup$1, {
		className: cn("grid gap-2", className),
		...props,
		ref
	});
});
RadioGroup.displayName = RadioGroup$1.displayName;
var RadioGroupItem = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem$1, {
		ref,
		className: cn("aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupIndicator, {
			className: "flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-3.5 w-3.5 fill-primary" })
		})
	});
});
RadioGroupItem.displayName = RadioGroupItem$1.displayName;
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
var logDay = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => Input.parse(d)).handler(createSsrRpc("9550e6caf09e393166c2105f4925700f6ef3bddcaae6e93c3fda8875a9251a35"));
var DEFAULT = {
	car_km: 0,
	bike_km: 0,
	walk_km: 0,
	bus_km: 0,
	train_km: 0,
	flight_km: 0,
	electricity_kwh: 0,
	diet: "mixed",
	plastic_kg: 0,
	paper_kg: 0,
	recycling_kg: 0,
	water_l: 100
};
function CalculatorPage() {
	const [v, setV] = (0, import_react.useState)(DEFAULT);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	const log = useServerFn(logDay);
	const breakdown = calculate(v);
	const set = (k, val) => setV((s) => ({
		...s,
		[k]: val
	}));
	const num = (k) => (e) => set(k, Number(e.target.value || 0));
	async function submit() {
		setSubmitting(true);
		try {
			const result = await log({ data: v });
			toast.success(`+${result.earned} EP — logged ${result.record.total_kg} kg CO₂`);
			if (result.awarded.length) toast.success(`🏆 Unlocked: ${result.awarded.map((a) => a.title).join(", ")}`);
			navigate({ to: "/dashboard" });
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed to log day");
		} finally {
			setSubmitting(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-bold",
			children: "Carbon Calculator"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground mt-1",
			children: "Log today's activities. Numbers are saved instantly."
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-[1fr_320px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Transport",
						subtitle: "Distance per day in kilometers",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { className: "size-5" }),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, {
								id: "car_km",
								label: "Car",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { className: "size-4" }),
								value: v.car_km,
								onChange: num("car_km")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, {
								id: "bus_km",
								label: "Bus",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bus, { className: "size-4" }),
								value: v.bus_km,
								onChange: num("bus_km")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, {
								id: "train_km",
								label: "Train",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrainFront, { className: "size-4" }),
								value: v.train_km,
								onChange: num("train_km")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, {
								id: "flight_km",
								label: "Flight",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plane, { className: "size-4" }),
								value: v.flight_km,
								onChange: num("flight_km")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, {
								id: "bike_km",
								label: "Bike",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "size-4" }),
								value: v.bike_km,
								onChange: num("bike_km")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, {
								id: "walk_km",
								label: "Walking",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footprints, { className: "size-4" }),
								value: v.walk_km,
								onChange: num("walk_km")
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						title: "Electricity",
						subtitle: "Daily consumption (kWh)",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-5" }),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, {
							id: "electricity_kwh",
							label: "kWh today",
							value: v.electricity_kwh,
							onChange: num("electricity_kwh")
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						title: "Diet",
						subtitle: "Pick what best fits today",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Utensils, { className: "size-5" }),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
							value: v.diet,
							onValueChange: (val) => set("diet", val),
							className: "grid grid-cols-2 gap-3",
							children: [
								{
									v: "vegan",
									l: "Vegan"
								},
								{
									v: "vegetarian",
									l: "Vegetarian"
								},
								{
									v: "mixed",
									l: "Mixed"
								},
								{
									v: "meat",
									l: "Meat-heavy"
								}
							].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: `diet-${opt.v}`,
								className: "flex items-center gap-3 rounded-xl border border-border bg-input/30 px-3 py-2.5 cursor-pointer hover:bg-accent/20 has-[input:checked]:bg-gradient-eco has-[input:checked]:text-primary-foreground has-[input:checked]:border-transparent transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
									value: opt.v,
									id: `diet-${opt.v}`,
									className: "sr-only"
								}), opt.l]
							}, opt.v))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						title: "Waste",
						subtitle: "Kilograms today",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-5" }),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, {
								id: "plastic_kg",
								label: "Plastic",
								value: v.plastic_kg,
								onChange: num("plastic_kg")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, {
								id: "paper_kg",
								label: "Paper",
								value: v.paper_kg,
								onChange: num("paper_kg")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, {
								id: "recycling_kg",
								label: "Recycled",
								value: v.recycling_kg,
								onChange: num("recycling_kg")
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						title: "Water",
						subtitle: "Liters today",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { className: "size-5" }),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberInput, {
							id: "water_l",
							label: "Liters",
							value: v.water_l,
							onChange: num("water_l")
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "lg:sticky lg:top-6 self-start",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass-strong shadow-glow",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-5 text-primary" }), " Live total"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Updates as you type" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-5xl font-display font-bold text-gradient",
									children: breakdown.total_kg.toFixed(1)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground mt-1",
									children: "kg CO₂e today"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Transport",
								v: breakdown.transport_kg
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Electricity",
								v: breakdown.electricity_kg
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Food",
								v: breakdown.food_kg
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Waste",
								v: breakdown.waste_kg
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Water",
								v: breakdown.water_kg
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: submit,
								disabled: submitting,
								className: "w-full bg-gradient-eco text-primary-foreground shadow-glow mt-2",
								children: submitting ? "Logging…" : "Log today"
							})
						]
					})]
				})
			})]
		})]
	});
}
function Section({ title, subtitle, icon, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "glass",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
			className: "flex items-center gap-2 text-base",
			children: [
				icon,
				" ",
				title
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: subtitle })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3",
			children
		})]
	});
}
function NumberInput({ id, label, value, onChange, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
			htmlFor: id,
			className: "text-xs text-muted-foreground flex items-center gap-1.5",
			children: [icon, label]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input$1, {
			id,
			type: "number",
			inputMode: "decimal",
			min: 0,
			step: "0.1",
			value,
			onChange
		})]
	});
}
function Row({ label, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "font-medium tabular-nums",
			children: [v.toFixed(2), " kg"]
		})]
	});
}
//#endregion
export { CalculatorPage as component };
