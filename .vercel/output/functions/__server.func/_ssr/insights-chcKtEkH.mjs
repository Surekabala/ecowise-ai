import { l as createServerFn } from "./esm-9EjmF9OT.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-Dpn8S0gM.mjs";
import { a as stringType, i as objectType, t as arrayType } from "../_libs/zod.mjs";
import { t as supabase } from "./client-BZOvTDJQ.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-PJVP9td7.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as DollarSign, g as LoaderCircle, o as TrendingDown, u as Sparkles, y as Gauge } from "../_libs/lucide-react.mjs";
import { n as useServerFn, t as createSsrRpc } from "./createSsrRpc-Bod76Q1f.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/insights-chcKtEkH.js
var import_jsx_runtime = require_jsx_runtime();
var InputSchema = objectType({ recordIds: arrayType(stringType()).optional() });
var generateRecommendations = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => InputSchema.parse(d ?? {})).handler(createSsrRpc("e97ac5b0821877643454beb44ada5300d87c2d2f0ad0e1300481f549600ce7cd"));
function InsightsPage() {
	const qc = useQueryClient();
	const gen = useServerFn(generateRecommendations);
	const latest = useQuery({
		queryKey: ["latest-ai"],
		queryFn: async () => {
			const { data: u } = await supabase.auth.getUser();
			const { data } = await supabase.from("ai_recommendations").select("*").eq("user_id", u.user.id).order("generated_at", { ascending: false }).limit(1).maybeSingle();
			return data;
		}
	});
	const mut = useMutation({
		mutationFn: () => gen({ data: {} }),
		onSuccess: () => {
			toast.success("Fresh insights generated");
			qc.invalidateQueries({ queryKey: ["latest-ai"] });
		},
		onError: (e) => toast.error(e instanceof Error ? e.message : "Failed to generate")
	});
	const content = latest.data?.content ?? mut.data;
	const recs = content?.recommendations ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-3xl font-bold flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
						className: "size-7 text-primary",
						"aria-hidden": true
					}), " AI Sustainability Advisor"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground mt-1",
					children: "Personalized actions based on your last 14 days."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => mut.mutate(),
					disabled: mut.isPending,
					className: "bg-gradient-eco text-primary-foreground shadow-glow",
					children: [mut.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), mut.isPending ? "Analyzing…" : "Generate insights"]
				})]
			}),
			content?.summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "glass-strong",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "p-6 text-base leading-relaxed",
					children: content.summary
				})
			}),
			recs.length === 0 && !mut.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "glass",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-10 text-center text-muted-foreground",
					children: [
						"Click ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Generate insights" }),
						" to get your personalized recommendations."
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid md:grid-cols-2 gap-4",
				children: recs.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base",
							children: r.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "capitalize",
							children: r.category
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: r.description })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "grid grid-cols-3 gap-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, { className: "size-4 text-primary" }),
								label: "CO₂ saved",
								value: `${r.impactKgPerWeek?.toFixed?.(1) ?? r.impactKgPerWeek} kg/wk`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "size-4 text-accent" }),
								label: "Savings",
								value: `$${r.savingsUsdPerMonth ?? 0}/mo`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-4 text-yellow-400" }),
								label: "Effort",
								value: r.difficulty
							})
						]
					})]
				}, i))
			})
		]
	});
}
function Stat({ icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg bg-muted/30 p-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5 text-xs text-muted-foreground",
			children: [icon, label]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-0.5 font-medium capitalize",
			children: value
		})]
	});
}
//#endregion
export { InsightsPage as component };
