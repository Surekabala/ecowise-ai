import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BZOvTDJQ.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { m as require_react, n as AvatarFallback$1, p as require_jsx_runtime, r as AvatarImage$1, t as Avatar$1 } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { M as Award, _ as Leaf, d as Shield, l as Target, o as TrendingDown, u as Sparkles, x as Flame } from "../_libs/lucide-react.mjs";
import { r as levelFromPoints, t as ACHIEVEMENT_DEFS } from "./carbon-Jmgo3OCS.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-CtX3ithx.mjs";
import { t as Progress } from "./progress-DOIEKRJF.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-Bs3SZCHe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Avatar = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar$1, {
	ref,
	className: cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className),
	...props
}));
Avatar.displayName = Avatar$1.displayName;
var AvatarImage = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage$1, {
	ref,
	className: cn("aspect-square h-full w-full", className),
	...props
}));
AvatarImage.displayName = AvatarImage$1.displayName;
var AvatarFallback = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback$1, {
	ref,
	className: cn("flex h-full w-full items-center justify-center rounded-full bg-muted", className),
	...props
}));
AvatarFallback.displayName = AvatarFallback$1.displayName;
var ICONS = {
	sparkles: Sparkles,
	flame: Flame,
	leaf: Leaf,
	shield: Shield,
	"trending-down": TrendingDown,
	target: Target,
	award: Award
};
function ProfilePage() {
	const { data, isLoading } = useQuery({
		queryKey: ["profile-data"],
		queryFn: async () => {
			const { data: u } = await supabase.auth.getUser();
			const uid = u.user.id;
			const [p, a, c] = await Promise.all([
				supabase.from("profiles").select("*").eq("id", uid).single(),
				supabase.from("achievements").select("*").eq("user_id", uid).order("earned_at", { ascending: false }),
				supabase.from("carbon_records").select("total_kg", { count: "exact" }).eq("user_id", uid)
			]);
			return {
				profile: p.data,
				achievements: a.data ?? [],
				totalLogs: c.count ?? 0,
				email: u.user?.email
			};
		}
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-40 glass rounded-xl animate-pulse" });
	const profile = data?.profile;
	const lvl = levelFromPoints(profile?.eco_points ?? 0);
	const earnedCodes = new Set(data?.achievements.map((a) => a.code) ?? []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "glass-strong shadow-glow",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "p-6 md:p-8 flex flex-wrap items-center gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
						className: "size-20 ring-2 ring-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, {
							src: profile?.avatar_url ?? void 0,
							alt: ""
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
							className: "bg-gradient-eco text-primary-foreground text-xl",
							children: (profile?.full_name ?? data?.email ?? "?").slice(0, 1).toUpperCase()
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-w-[200px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-2xl font-bold",
								children: profile?.full_name ?? "Eco Explorer"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: data?.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "outline",
									className: "glass gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-3 text-orange-400" }),
										" ",
										profile?.streak_days ?? 0,
										"-day streak"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "outline",
									className: "glass gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "size-3 text-primary" }),
										" ",
										data?.totalLogs ?? 0,
										" days logged"
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-[220px] flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-medium",
								children: ["Level ", lvl.level]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [
									profile?.eco_points ?? 0,
									" / ",
									lvl.nextThreshold,
									" EP"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
							value: lvl.progressPct,
							className: "mt-2 h-2"
						})]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "glass",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "size-5 text-primary" }), " Badges"]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "grid sm:grid-cols-2 md:grid-cols-3 gap-3",
				children: ACHIEVEMENT_DEFS.map((a) => {
					const earned = earnedCodes.has(a.code);
					const Icon = ICONS[a.icon] ?? Award;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `rounded-xl p-4 border ${earned ? "bg-gradient-eco text-primary-foreground border-transparent shadow-glow" : "glass opacity-60"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `size-10 rounded-lg flex items-center justify-center ${earned ? "bg-black/20" : "bg-muted/40"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-semibold text-sm",
								children: a.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `text-xs ${earned ? "opacity-90" : "text-muted-foreground"}`,
								children: a.description
							})] })]
						})
					}, a.code);
				})
			})]
		})]
	});
}
//#endregion
export { ProfilePage as component };
