import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as supabase } from "./client-BZOvTDJQ.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-PJVP9td7.mjs";
import { N as ArrowRight, _ as Leaf, a as Trophy, k as Calculator, u as Sparkles, x as Flame } from "../_libs/lucide-react.mjs";
import { r as levelFromPoints } from "./carbon-Jmgo3OCS.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-CtX3ithx.mjs";
import { t as Progress } from "./progress-DOIEKRJF.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as Area, c as Cell, d as Legend, i as XAxis, l as ResponsiveContainer, n as PieChart, o as CartesianGrid, r as YAxis, s as Pie, t as AreaChart, u as Tooltip } from "../_libs/recharts+[...].mjs";
import { n as format, t as subDays } from "../_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-fZpSZVbl.js
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
	const { data, isLoading } = useQuery({
		queryKey: ["dashboard-data"],
		queryFn: async () => {
			const uid = (await supabase.auth.getUser()).data.user?.id;
			if (!uid) throw new Error("Not signed in");
			const [{ data: profile }, { data: records }, { data: achievements }] = await Promise.all([
				supabase.from("profiles").select("*").eq("id", uid).single(),
				supabase.from("carbon_records").select("*").eq("user_id", uid).order("record_date", { ascending: false }).limit(30),
				supabase.from("achievements").select("*").eq("user_id", uid).order("earned_at", { ascending: false })
			]);
			return {
				profile,
				records: records ?? [],
				achievements: achievements ?? []
			};
		}
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {});
	const profile = data?.profile;
	const records = data?.records ?? [];
	const lvl = levelFromPoints(profile?.eco_points ?? 0);
	const last7 = Array.from({ length: 7 }, (_, i) => {
		const d = format(subDays(/* @__PURE__ */ new Date(), 6 - i), "yyyy-MM-dd");
		const r = records.find((x) => x.record_date === d);
		return {
			date: format(subDays(/* @__PURE__ */ new Date(), 6 - i), "EEE"),
			total: r ? Number(r.total_kg) : 0
		};
	});
	const todayKg = records[0]?.record_date === (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) ? Number(records[0].total_kg) : 0;
	const weekTotal = last7.reduce((a, b) => a + b.total, 0);
	const breakdownSrc = records.slice(0, 7);
	const breakdown = breakdownSrc.length ? [
		{
			name: "Transport",
			value: sum(breakdownSrc, "transport_kg")
		},
		{
			name: "Electricity",
			value: sum(breakdownSrc, "electricity_kg")
		},
		{
			name: "Food",
			value: sum(breakdownSrc, "food_kg")
		},
		{
			name: "Waste",
			value: sum(breakdownSrc, "waste_kg")
		},
		{
			name: "Water",
			value: sum(breakdownSrc, "water_kg")
		}
	].filter((x) => x.value > .01) : [];
	const colors = [
		"var(--chart-1)",
		"var(--chart-2)",
		"var(--chart-3)",
		"var(--chart-4)",
		"var(--chart-5)"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-3xl font-bold",
					children: ["Welcome back", profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground mt-1",
					children: "Here's your sustainability snapshot."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "bg-gradient-eco text-primary-foreground shadow-glow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/calculator",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, {
							className: "size-4",
							"aria-hidden": true
						}), " Log today"]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Today",
						value: todayKg ? `${todayKg.toFixed(1)} kg` : "—",
						sub: todayKg ? compareToAvg(todayKg) : "Not logged yet",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "size-5 text-primary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "This week",
						value: `${weekTotal.toFixed(1)} kg`,
						sub: `${(weekTotal / 7).toFixed(1)} kg/day avg`,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "size-5 text-accent" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Streak",
						value: `${profile?.streak_days ?? 0} days`,
						sub: "Keep it going!",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-5 text-orange-400" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: `Level ${lvl.level}`,
						value: `${profile?.eco_points ?? 0} EP`,
						sub: `${lvl.progressPct}% to L${lvl.level + 1}`,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "size-5 text-yellow-400" }),
						progress: lvl.progressPct
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Last 7 days" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "h-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
							data: last7,
							margin: {
								top: 5,
								right: 10,
								left: -20,
								bottom: 0
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
									id: "g1",
									x1: "0",
									y1: "0",
									x2: "0",
									y2: "1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "0%",
										stopColor: "var(--color-primary)",
										stopOpacity: .6
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "100%",
										stopColor: "var(--color-primary)",
										stopOpacity: 0
									})]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									stroke: "var(--color-border)",
									strokeDasharray: "3 3"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "date",
									stroke: "var(--color-muted-foreground)",
									fontSize: 12
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									stroke: "var(--color-muted-foreground)",
									fontSize: 12
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									contentStyle: {
										background: "var(--color-popover)",
										border: "1px solid var(--color-border)",
										borderRadius: 8
									},
									formatter: (v) => [`${v.toFixed(1)} kg`, "CO₂"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									type: "monotone",
									dataKey: "total",
									stroke: "var(--color-primary)",
									fill: "url(#g1)"
								})
							]
						}) })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Sources (7d)" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "h-64",
						children: breakdown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
								data: breakdown,
								dataKey: "value",
								nameKey: "name",
								innerRadius: 40,
								outerRadius: 70,
								paddingAngle: 3,
								children: breakdown.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: colors[i % colors.length] }, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: { fontSize: 12 } }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
								contentStyle: {
									background: "var(--color-popover)",
									border: "1px solid var(--color-border)",
									borderRadius: 8
								},
								formatter: (v) => [`${v.toFixed(1)} kg`, "CO₂"]
							})
						] }) })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "flex flex-row items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Recent achievements" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/profile",
							children: ["View all ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								className: "size-4 ml-1",
								"aria-hidden": true
							})]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: (data?.achievements?.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm text-muted-foreground",
					children: [
						"Log your first day to start earning badges.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/calculator",
							className: "underline",
							children: "Start now"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: data.achievements.slice(0, 8).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						variant: "outline",
						className: "glass gap-1 py-1.5 px-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
								className: "size-3 text-primary",
								"aria-hidden": true
							}),
							" ",
							a.title
						]
					}, a.id))
				}) })]
			})
		]
	});
}
function StatCard({ label, value, sub, icon, progress }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "glass",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), icon]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 text-2xl font-display font-bold",
					children: value
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 text-xs text-muted-foreground",
					children: sub
				}),
				progress != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
					value: progress,
					className: "mt-3 h-1.5"
				})
			]
		})
	});
}
function Skeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 animate-pulse",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-64 bg-muted rounded" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 glass rounded-xl" }, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 glass rounded-xl" })
		]
	});
}
function Empty() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-full flex items-center justify-center text-sm text-muted-foreground",
		children: "Log a day to see your breakdown."
	});
}
function sum(arr, key) {
	return arr.reduce((a, b) => a + Number(b[key] ?? 0), 0);
}
function compareToAvg(kg) {
	const diff = kg - 13;
	if (diff < 0) return `${Math.abs(diff).toFixed(1)} kg below average 🌱`;
	return `${diff.toFixed(1)} kg above average`;
}
//#endregion
export { Dashboard as component };
