import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-PJVP9td7.mjs";
import { D as ChartColumn, E as Check, N as ArrowRight, _ as Leaf, a as Trophy, l as Target, o as TrendingDown, u as Sparkles } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Feg6sgqK.js
var import_jsx_runtime = require_jsx_runtime();
var hero_forest_default = "/assets/hero-forest-BBXAN8Zt.jpg";
function Landing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 glass-strong border-b border-border/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-6xl flex items-center justify-between px-4 py-3 md:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "flex items-center gap-2 font-display text-lg font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex size-8 items-center justify-center rounded-lg bg-gradient-eco shadow-glow",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, {
								className: "size-4 text-primary-foreground",
								"aria-hidden": true
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient",
							children: "CarbonWise AI"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/auth",
							className: "text-sm text-muted-foreground hover:text-foreground px-3 py-2",
							children: "Sign in"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "bg-gradient-eco text-primary-foreground shadow-glow hover:opacity-95",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/auth",
								children: "Get started"
							})
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "relative overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 -z-10 opacity-40",
						style: {
							backgroundImage: `url(${hero_forest_default})`,
							backgroundSize: "cover",
							backgroundPosition: "center",
							maskImage: "linear-gradient(to bottom, black 0%, transparent 100%)"
						},
						"aria-hidden": true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-6xl px-4 md:px-8 pt-20 pb-24 md:pt-32 md:pb-36 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
									className: "size-3 text-primary",
									"aria-hidden": true
								}), " AI-powered sustainability"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-6 text-4xl md:text-6xl font-bold tracking-tight",
								children: [
									"Know your footprint. ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", { className: "hidden md:block" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gradient",
										children: "Shrink it with AI."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 mx-auto max-w-2xl text-base md:text-lg text-muted-foreground",
								children: "Log a day in 60 seconds. CarbonWise calculates your CO₂, spots your biggest emission sources, and gives you specific actions to cut your impact — with rewards for every win."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap justify-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									className: "bg-gradient-eco text-primary-foreground shadow-glow",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/auth",
										children: ["Start free ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
											className: "ml-1 size-4",
											"aria-hidden": true
										})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									variant: "outline",
									className: "glass border-border/60",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#how",
										children: "See how it works"
									})
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mx-auto max-w-6xl px-4 md:px-8 -mt-12 md:-mt-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 md:grid-cols-4 gap-4",
						children: [
							{
								v: "13kg",
								l: "Daily global average CO₂"
							},
							{
								v: "60s",
								l: "To log a day"
							},
							{
								v: "4–6",
								l: "AI actions per week"
							},
							{
								v: "100%",
								l: "Free during beta"
							}
						].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass rounded-2xl p-5 text-center shadow-soft",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl md:text-3xl font-display font-bold text-gradient",
								children: s.v
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-xs text-muted-foreground",
								children: s.l
							})]
						}, s.l))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "how",
					className: "mx-auto max-w-6xl px-4 md:px-8 py-24",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl md:text-4xl font-bold text-center",
							children: "Built to make sustainability stick"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-center text-muted-foreground max-w-2xl mx-auto",
							children: "A clean dashboard, evidence-based math, and an AI advisor that meets you where you are."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-12 grid md:grid-cols-3 gap-5",
							children: [
								{
									i: ChartColumn,
									t: "Calculator",
									d: "Transport, electricity, diet, waste, water — all in one quick log using DEFRA/EPA factors."
								},
								{
									i: Sparkles,
									t: "AI Advisor",
									d: "Personalized recommendations with kg saved, $ saved, and difficulty — based on your real patterns."
								},
								{
									i: Target,
									t: "Goals",
									d: "Set a reduction target and watch the progress bar fill as your numbers drop."
								},
								{
									i: TrendingDown,
									t: "Insights",
									d: "Trends and a breakdown of where your emissions come from over time."
								},
								{
									i: Trophy,
									t: "Eco Points & Badges",
									d: "Earn points and unlock badges for logging streaks and beating averages."
								},
								{
									i: Leaf,
									t: "Privacy-first",
									d: "Your data is yours. Locked per-user with row-level security."
								}
							].map(({ i: Icon, t, d }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "glass rounded-2xl p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "inline-flex size-10 items-center justify-center rounded-xl bg-gradient-eco shadow-glow",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											className: "size-5 text-primary-foreground",
											"aria-hidden": true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-4 text-lg font-semibold",
										children: t
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: d
									})
								]
							}, t))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mx-auto max-w-6xl px-4 md:px-8 pb-24",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-strong rounded-3xl p-10 md:p-16 text-center shadow-glow",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-3xl md:text-4xl font-bold",
								children: "Start your first carbon check"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-muted-foreground max-w-xl mx-auto",
								children: "No credit card. Sign in with Google or email and log a day in under a minute."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 flex flex-wrap justify-center gap-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									className: "bg-gradient-eco text-primary-foreground shadow-glow",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/auth",
										children: "Create free account"
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-8 grid sm:grid-cols-3 gap-3 text-sm text-muted-foreground max-w-2xl mx-auto",
								children: [
									"AI insights",
									"Daily streaks",
									"Reduction goals"
								].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center justify-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											className: "size-4 text-primary",
											"aria-hidden": true
										}),
										" ",
										f
									]
								}, f))
							})
						]
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border/40 py-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-6xl px-4 md:px-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, {
							className: "size-4 text-primary",
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" CarbonWise AI"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Made for a greener tomorrow 🌱" })]
				})
			})
		]
	});
}
//#endregion
export { Landing as component };
