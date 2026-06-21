import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BZOvTDJQ.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { m as require_react, p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { n as Label, t as Input } from "./label-N2deYTEC.mjs";
import { t as Button } from "./button-PJVP9td7.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { T as CircleCheck, f as Plus, l as Target, n as X, s as Trash2 } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay$1, c as DialogTrigger$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.mjs";
import { t as Progress } from "./progress-DOIEKRJF.mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/goals-BHQWVtC0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var Dialog = Dialog$1;
var DialogTrigger = DialogTrigger$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
function GoalsPage() {
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	const { data, isLoading } = useQuery({
		queryKey: ["goals-data"],
		queryFn: async () => {
			const { data: u } = await supabase.auth.getUser();
			const uid = u.user.id;
			const [g, r] = await Promise.all([supabase.from("goals").select("*").eq("user_id", uid).order("created_at", { ascending: false }), supabase.from("carbon_records").select("total_kg, record_date").eq("user_id", uid).order("record_date", { ascending: false }).limit(30)]);
			return {
				goals: g.data ?? [],
				records: r.data ?? []
			};
		}
	});
	async function createGoal(form) {
		const title = String(form.get("title") ?? "").trim().slice(0, 80);
		const description = String(form.get("description") ?? "").trim().slice(0, 400);
		const target_reduction_pct = Math.min(100, Math.max(1, Number(form.get("target_reduction_pct") ?? 10)));
		const target_date = String(form.get("target_date") ?? "") || null;
		if (!title) return toast.error("Add a title");
		const { data: u } = await supabase.auth.getUser();
		const uid = u.user.id;
		const baseline = (data?.records ?? []).slice(0, 14).reduce((a, b) => a + Number(b.total_kg), 0) / Math.max(1, Math.min(14, data?.records.length ?? 1));
		const { error } = await supabase.from("goals").insert({
			user_id: uid,
			title,
			description,
			target_reduction_pct,
			target_date,
			baseline_kg: Number(baseline.toFixed(2)) || 0
		});
		if (error) return toast.error(error.message);
		await supabase.from("achievements").insert({
			user_id: uid,
			code: "goal_setter",
			title: "Goal Setter",
			description: "Created your first goal",
			icon: "target"
		}).then(() => {}, () => {});
		toast.success("Goal created!");
		setOpen(false);
		qc.invalidateQueries({ queryKey: ["goals-data"] });
	}
	async function deleteGoal(id) {
		const { error } = await supabase.from("goals").delete().eq("id", id);
		if (error) return toast.error(error.message);
		toast.success("Goal removed");
		qc.invalidateQueries({ queryKey: ["goals-data"] });
	}
	const recordsAvg = (data?.records ?? []).slice(0, 7).reduce((a, b) => a + Number(b.total_kg), 0) / Math.max(1, Math.min(7, data?.records?.length ?? 1));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-end justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-bold",
				children: "Reduction Goals"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground mt-1",
				children: "Set a target and track your progress."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open,
				onOpenChange: setOpen,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "bg-gradient-eco text-primary-foreground shadow-glow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " New goal"]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "glass-strong",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Create a goal" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						id: "goal-form",
						onSubmit: (e) => {
							e.preventDefault();
							createGoal(new FormData(e.currentTarget));
						},
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "title",
									children: "Title"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "title",
									name: "title",
									maxLength: 80,
									placeholder: "Cut my emissions by 10%",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "description",
									children: "Why?"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "description",
									name: "description",
									maxLength: 400,
									placeholder: "A note to your future self…"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "target_reduction_pct",
										children: "Reduce by (%)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "target_reduction_pct",
										name: "target_reduction_pct",
										type: "number",
										min: 1,
										max: 100,
										defaultValue: 10
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "target_date",
										children: "Target date"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "target_date",
										name: "target_date",
										type: "date"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								className: "bg-gradient-eco text-primary-foreground shadow-glow",
								children: "Create"
							}) })
						]
					})]
				})]
			})]
		}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-40 glass rounded-xl animate-pulse" }) : (data?.goals.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "glass",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "p-10 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, {
						className: "size-10 mx-auto text-primary",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 text-lg font-semibold",
						children: "No goals yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Set your first reduction target to get started."
					})
				]
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid md:grid-cols-2 gap-4",
			children: data.goals.map((g) => {
				const target = Number(g.baseline_kg) * (1 - Number(g.target_reduction_pct) / 100);
				const progress = g.baseline_kg > 0 ? Math.min(100, Math.max(0, Math.round((Number(g.baseline_kg) - recordsAvg) / (Number(g.baseline_kg) - target) * 100))) : 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "flex flex-row items-start justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
							className: "flex items-center gap-2",
							children: [recordsAvg <= target && Number(g.baseline_kg) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
								className: "size-5 text-primary",
								"aria-hidden": true
							}), g.title]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardDescription, { children: [
							"Reduce by ",
							Number(g.target_reduction_pct).toFixed(0),
							"% · target ",
							target.toFixed(1),
							" kg/day",
							g.target_date && ` · by ${g.target_date}`
						] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							"aria-label": "Delete goal",
							onClick: () => deleteGoal(g.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-3",
						children: [
							g.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: g.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
								value: progress,
								className: "h-2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Baseline ",
									Number(g.baseline_kg).toFixed(1),
									" kg/day"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Now ",
									recordsAvg.toFixed(1),
									" kg/day"
								] })]
							})
						]
					})]
				}, g.id);
			})
		})]
	});
}
//#endregion
export { GoalsPage as component };
