import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { generateRecommendations } from "@/lib/ai-advisor.functions";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2, DollarSign, TrendingDown, Gauge } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/insights")({
  head: () => ({ meta: [{ title: "AI Insights — CarbonWise AI" }, { name: "robots", content: "noindex" }] }),
  component: InsightsPage,
});

function InsightsPage() {
  const qc = useQueryClient();
  const gen = useServerFn(generateRecommendations);

  const latest = useQuery({
    queryKey: ["latest-ai"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      const { data } = await supabase
        .from("ai_recommendations")
        .select("*")
        .eq("user_id", u.user!.id)
        .order("generated_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      return data;
    },
  });

  const mut = useMutation({
    mutationFn: () => gen({ data: {} }),
    onSuccess: () => {
      toast.success("Fresh insights generated");
      qc.invalidateQueries({ queryKey: ["latest-ai"] });
    },
    onError: (e: unknown) => toast.error(e instanceof Error ? e.message : "Failed to generate"),
  });

  const content = (latest.data?.content ?? mut.data) as { summary?: string; recommendations?: Recommendation[] } | undefined;
  const recs = content?.recommendations ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Sparkles className="size-7 text-primary" aria-hidden /> AI Sustainability Advisor
          </h1>
          <p className="text-muted-foreground mt-1">Personalized actions based on your last 14 days.</p>
        </div>
        <Button
          onClick={() => mut.mutate()}
          disabled={mut.isPending}
          className="bg-gradient-eco text-primary-foreground shadow-glow"
        >
          {mut.isPending ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
          {mut.isPending ? "Analyzing…" : "Generate insights"}
        </Button>
      </div>

      {content?.summary && (
        <Card className="glass-strong">
          <CardContent className="p-6 text-base leading-relaxed">{content.summary}</CardContent>
        </Card>
      )}

      {recs.length === 0 && !mut.isPending && (
        <Card className="glass">
          <CardContent className="p-10 text-center text-muted-foreground">
            Click <strong>Generate insights</strong> to get your personalized recommendations.
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {recs.map((r, i) => (
          <Card key={i} className="glass">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">{r.title}</CardTitle>
                <Badge variant="outline" className="capitalize">{r.category}</Badge>
              </div>
              <CardDescription>{r.description}</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-3 text-sm">
              <Stat icon={<TrendingDown className="size-4 text-primary" />} label="CO₂ saved" value={`${r.impactKgPerWeek?.toFixed?.(1) ?? r.impactKgPerWeek} kg/wk`} />
              <Stat icon={<DollarSign className="size-4 text-accent" />} label="Savings" value={`$${r.savingsUsdPerMonth ?? 0}/mo`} />
              <Stat icon={<Gauge className="size-4 text-yellow-400" />} label="Effort" value={r.difficulty} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

type Recommendation = {
  title: string;
  description: string;
  impactKgPerWeek: number;
  savingsUsdPerMonth: number;
  difficulty: string;
  category: string;
};

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/30 p-2.5">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">{icon}{label}</div>
      <div className="mt-0.5 font-medium capitalize">{value}</div>
    </div>
  );
}
