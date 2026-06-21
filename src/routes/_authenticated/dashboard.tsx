import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { GLOBAL_DAILY_AVG, levelFromPoints } from "@/lib/carbon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Flame, Trophy, Leaf, ArrowRight, Calculator as CalcIcon, Sparkles } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { format, subDays } from "date-fns";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — CarbonWise AI" }, { name: "robots", content: "noindex" }] }),
  component: Dashboard,
});

function Dashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard-data"],
    queryFn: async () => {
      const userRes = await supabase.auth.getUser();
      const uid = userRes.data.user?.id;
      if (!uid) throw new Error("Not signed in");
      const [{ data: profile }, { data: records }, { data: achievements }] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", uid).single(),
        supabase
          .from("carbon_records")
          .select("*")
          .eq("user_id", uid)
          .order("record_date", { ascending: false })
          .limit(30),
        supabase.from("achievements").select("*").eq("user_id", uid).order("earned_at", { ascending: false }),
      ]);
      return { profile, records: records ?? [], achievements: achievements ?? [] };
    },
  });

  if (isLoading) return <Skeleton />;
  const profile = data?.profile;
  const records = data?.records ?? [];
  const lvl = levelFromPoints(profile?.eco_points ?? 0);

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = format(subDays(new Date(), 6 - i), "yyyy-MM-dd");
    const r = records.find((x) => x.record_date === d);
    return {
      date: format(subDays(new Date(), 6 - i), "EEE"),
      total: r ? Number(r.total_kg) : 0,
    };
  });

  const todayKg = records[0]?.record_date === new Date().toISOString().slice(0, 10) ? Number(records[0].total_kg) : 0;
  const weekTotal = last7.reduce((a, b) => a + b.total, 0);
  const breakdownSrc = records.slice(0, 7);
  const breakdown = breakdownSrc.length
    ? [
        { name: "Transport", value: sum(breakdownSrc, "transport_kg") },
        { name: "Electricity", value: sum(breakdownSrc, "electricity_kg") },
        { name: "Food", value: sum(breakdownSrc, "food_kg") },
        { name: "Waste", value: sum(breakdownSrc, "waste_kg") },
        { name: "Water", value: sum(breakdownSrc, "water_kg") },
      ].filter((x) => x.value > 0.01)
    : [];

  const colors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome back{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}</h1>
          <p className="text-muted-foreground mt-1">Here&apos;s your sustainability snapshot.</p>
        </div>
        <Button asChild className="bg-gradient-eco text-primary-foreground shadow-glow">
          <Link to="/calculator">
            <CalcIcon className="size-4" aria-hidden /> Log today
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Today"
          value={todayKg ? `${todayKg.toFixed(1)} kg` : "—"}
          sub={todayKg ? compareToAvg(todayKg) : "Not logged yet"}
          icon={<Leaf className="size-5 text-primary" />}
        />
        <StatCard label="This week" value={`${weekTotal.toFixed(1)} kg`} sub={`${(weekTotal / 7).toFixed(1)} kg/day avg`} icon={<Leaf className="size-5 text-accent" />} />
        <StatCard
          label="Streak"
          value={`${profile?.streak_days ?? 0} days`}
          sub="Keep it going!"
          icon={<Flame className="size-5 text-orange-400" />}
        />
        <StatCard
          label={`Level ${lvl.level}`}
          value={`${profile?.eco_points ?? 0} EP`}
          sub={`${lvl.progressPct}% to L${lvl.level + 1}`}
          icon={<Trophy className="size-5 text-yellow-400" />}
          progress={lvl.progressPct}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glass lg:col-span-2">
          <CardHeader>
            <CardTitle>Last 7 days</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer>
              <AreaChart data={last7} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }}
                  formatter={(v: number) => [`${v.toFixed(1)} kg`, "CO₂"]}
                />
                <Area type="monotone" dataKey="total" stroke="var(--color-primary)" fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle>Sources (7d)</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            {breakdown.length === 0 ? (
              <Empty />
            ) : (
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={breakdown} dataKey="value" nameKey="name" innerRadius={40} outerRadius={70} paddingAngle={3}>
                    {breakdown.map((_, i) => (
                      <Cell key={i} fill={colors[i % colors.length]} />
                    ))}
                  </Pie>
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8 }}
                    formatter={(v: number) => [`${v.toFixed(1)} kg`, "CO₂"]}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="glass">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent achievements</CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link to="/profile">View all <ArrowRight className="size-4 ml-1" aria-hidden /></Link>
          </Button>
        </CardHeader>
        <CardContent>
          {(data?.achievements?.length ?? 0) === 0 ? (
            <div className="text-sm text-muted-foreground">
              Log your first day to start earning badges.{" "}
              <Link to="/calculator" className="underline">Start now</Link>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {data!.achievements.slice(0, 8).map((a) => (
                <Badge key={a.id} variant="outline" className="glass gap-1 py-1.5 px-3">
                  <Sparkles className="size-3 text-primary" aria-hidden /> {a.title}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  label, value, sub, icon, progress,
}: { label: string; value: string; sub: string; icon: React.ReactNode; progress?: number }) {
  return (
    <Card className="glass">
      <CardContent className="p-5">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{label}</span>
          {icon}
        </div>
        <div className="mt-2 text-2xl font-display font-bold">{value}</div>
        <div className="mt-1 text-xs text-muted-foreground">{sub}</div>
        {progress != null && <Progress value={progress} className="mt-3 h-1.5" />}
      </CardContent>
    </Card>
  );
}

function Skeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 w-64 bg-muted rounded" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 glass rounded-xl" />
        ))}
      </div>
      <div className="h-64 glass rounded-xl" />
    </div>
  );
}

function Empty() {
  return (
    <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
      Log a day to see your breakdown.
    </div>
  );
}

function sum<T extends Record<string, unknown>>(arr: T[], key: keyof T) {
  return arr.reduce((a, b) => a + Number(b[key] ?? 0), 0);
}

function compareToAvg(kg: number) {
  const diff = kg - GLOBAL_DAILY_AVG;
  if (diff < 0) return `${Math.abs(diff).toFixed(1)} kg below average 🌱`;
  return `${diff.toFixed(1)} kg above average`;
}
