import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ACHIEVEMENT_DEFS, levelFromPoints } from "@/lib/carbon";
import { Award, Flame, Sparkles, Leaf, Shield, TrendingDown, Target } from "lucide-react";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({ meta: [{ title: "Profile — CarbonWise AI" }, { name: "robots", content: "noindex" }] }),
  component: ProfilePage,
});

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles, flame: Flame, leaf: Leaf, shield: Shield, "trending-down": TrendingDown, target: Target, award: Award,
};

function ProfilePage() {
  const { data, isLoading } = useQuery({
    queryKey: ["profile-data"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      const uid = u.user!.id;
      const [p, a, c] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", uid).single(),
        supabase.from("achievements").select("*").eq("user_id", uid).order("earned_at", { ascending: false }),
        supabase.from("carbon_records").select("total_kg", { count: "exact" }).eq("user_id", uid),
      ]);
      return { profile: p.data, achievements: a.data ?? [], totalLogs: c.count ?? 0, email: u.user?.email };
    },
  });

  if (isLoading) return <div className="h-40 glass rounded-xl animate-pulse" />;
  const profile = data?.profile;
  const lvl = levelFromPoints(profile?.eco_points ?? 0);
  const earnedCodes = new Set(data?.achievements.map((a) => a.code) ?? []);

  return (
    <div className="space-y-6">
      <Card className="glass-strong shadow-glow">
        <CardContent className="p-6 md:p-8 flex flex-wrap items-center gap-6">
          <Avatar className="size-20 ring-2 ring-primary">
            <AvatarImage src={profile?.avatar_url ?? undefined} alt="" />
            <AvatarFallback className="bg-gradient-eco text-primary-foreground text-xl">
              {(profile?.full_name ?? data?.email ?? "?").slice(0, 1).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-[200px]">
            <h1 className="text-2xl font-bold">{profile?.full_name ?? "Eco Explorer"}</h1>
            <p className="text-sm text-muted-foreground">{data?.email}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant="outline" className="glass gap-1"><Flame className="size-3 text-orange-400" /> {profile?.streak_days ?? 0}-day streak</Badge>
              <Badge variant="outline" className="glass gap-1"><Leaf className="size-3 text-primary" /> {data?.totalLogs ?? 0} days logged</Badge>
            </div>
          </div>
          <div className="min-w-[220px] flex-1">
            <div className="flex justify-between text-sm">
              <span className="font-medium">Level {lvl.level}</span>
              <span className="text-muted-foreground">{profile?.eco_points ?? 0} / {lvl.nextThreshold} EP</span>
            </div>
            <Progress value={lvl.progressPct} className="mt-2 h-2" />
          </div>
        </CardContent>
      </Card>

      <Card className="glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Award className="size-5 text-primary" /> Badges</CardTitle>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
          {ACHIEVEMENT_DEFS.map((a) => {
            const earned = earnedCodes.has(a.code);
            const Icon = ICONS[a.icon] ?? Award;
            return (
              <div
                key={a.code}
                className={`rounded-xl p-4 border ${earned ? "bg-gradient-eco text-primary-foreground border-transparent shadow-glow" : "glass opacity-60"}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`size-10 rounded-lg flex items-center justify-center ${earned ? "bg-black/20" : "bg-muted/40"}`}>
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{a.title}</div>
                    <div className={`text-xs ${earned ? "opacity-90" : "text-muted-foreground"}`}>{a.description}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
