import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Target, Plus, CheckCircle2, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/goals")({
  head: () => ({ meta: [{ title: "Goals — CarbonWise AI" }, { name: "robots", content: "noindex" }] }),
  component: GoalsPage,
});

function GoalsPage() {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["goals-data"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      const uid = u.user!.id;
      const [g, r] = await Promise.all([
        supabase.from("goals").select("*").eq("user_id", uid).order("created_at", { ascending: false }),
        supabase
          .from("carbon_records")
          .select("total_kg, record_date")
          .eq("user_id", uid)
          .order("record_date", { ascending: false })
          .limit(30),
      ]);
      return { goals: g.data ?? [], records: r.data ?? [] };
    },
  });

  async function createGoal(form: FormData) {
    const title = String(form.get("title") ?? "").trim().slice(0, 80);
    const description = String(form.get("description") ?? "").trim().slice(0, 400);
    const target_reduction_pct = Math.min(100, Math.max(1, Number(form.get("target_reduction_pct") ?? 10)));
    const target_date = String(form.get("target_date") ?? "") || null;
    if (!title) return toast.error("Add a title");

    const { data: u } = await supabase.auth.getUser();
    const uid = u.user!.id;
    const baseline = (data?.records ?? []).slice(0, 14).reduce((a, b) => a + Number(b.total_kg), 0) / Math.max(1, Math.min(14, data?.records.length ?? 1));
    const { error } = await supabase.from("goals").insert({
      user_id: uid, title, description, target_reduction_pct, target_date,
      baseline_kg: Number(baseline.toFixed(2)) || 0,
    });
    if (error) return toast.error(error.message);

    // First-goal achievement
    await supabase.from("achievements").insert({
      user_id: uid, code: "goal_setter", title: "Goal Setter", description: "Created your first goal", icon: "target",
    }).then(() => {}, () => {});

    toast.success("Goal created!");
    setOpen(false);
    qc.invalidateQueries({ queryKey: ["goals-data"] });
  }

  async function deleteGoal(id: string) {
    const { error } = await supabase.from("goals").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Goal removed");
    qc.invalidateQueries({ queryKey: ["goals-data"] });
  }

  const recordsAvg = (data?.records ?? []).slice(0, 7).reduce((a, b) => a + Number(b.total_kg), 0) / Math.max(1, Math.min(7, data?.records?.length ?? 1));

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reduction Goals</h1>
          <p className="text-muted-foreground mt-1">Set a target and track your progress.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-eco text-primary-foreground shadow-glow">
              <Plus className="size-4" /> New goal
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-strong">
            <DialogHeader>
              <DialogTitle>Create a goal</DialogTitle>
            </DialogHeader>
            <form
              id="goal-form"
              onSubmit={(e) => { e.preventDefault(); createGoal(new FormData(e.currentTarget)); }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" maxLength={80} placeholder="Cut my emissions by 10%" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Why?</Label>
                <Textarea id="description" name="description" maxLength={400} placeholder="A note to your future self…" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="target_reduction_pct">Reduce by (%)</Label>
                  <Input id="target_reduction_pct" name="target_reduction_pct" type="number" min={1} max={100} defaultValue={10} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="target_date">Target date</Label>
                  <Input id="target_date" name="target_date" type="date" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="bg-gradient-eco text-primary-foreground shadow-glow">Create</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="h-40 glass rounded-xl animate-pulse" />
      ) : (data?.goals.length ?? 0) === 0 ? (
        <Card className="glass">
          <CardContent className="p-10 text-center">
            <Target className="size-10 mx-auto text-primary" aria-hidden />
            <h2 className="mt-3 text-lg font-semibold">No goals yet</h2>
            <p className="mt-1 text-sm text-muted-foreground">Set your first reduction target to get started.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {data!.goals.map((g) => {
            const target = Number(g.baseline_kg) * (1 - Number(g.target_reduction_pct) / 100);
            const progress = g.baseline_kg > 0
              ? Math.min(100, Math.max(0, Math.round(((Number(g.baseline_kg) - recordsAvg) / (Number(g.baseline_kg) - target)) * 100)))
              : 0;
            const achieved = recordsAvg <= target && Number(g.baseline_kg) > 0;
            return (
              <Card key={g.id} className="glass">
                <CardHeader className="flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {achieved && <CheckCircle2 className="size-5 text-primary" aria-hidden />}
                      {g.title}
                    </CardTitle>
                    <CardDescription>
                      Reduce by {Number(g.target_reduction_pct).toFixed(0)}% · target {target.toFixed(1)} kg/day
                      {g.target_date && ` · by ${g.target_date}`}
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost" size="icon" aria-label="Delete goal"
                    onClick={() => deleteGoal(g.id)}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {g.description && <p className="text-sm text-muted-foreground">{g.description}</p>}
                  <Progress value={progress} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Baseline {Number(g.baseline_kg).toFixed(1)} kg/day</span>
                    <span>Now {recordsAvg.toFixed(1)} kg/day</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
