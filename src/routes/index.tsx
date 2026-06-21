import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Leaf, Sparkles, Target, TrendingDown, BarChart3, Trophy, ArrowRight, Check } from "lucide-react";
import heroForest from "@/assets/hero-forest.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CarbonWise AI — Track and reduce your carbon footprint" },
      { name: "description", content: "AI-powered carbon footprint tracking. Log daily activities, see personalized insights, set reduction goals, and earn eco rewards." },
      { property: "og:title", content: "CarbonWise AI — Smart carbon footprint tracking" },
      { property: "og:description", content: "AI-powered carbon footprint tracking with gamified goals." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-20 glass-strong border-b border-border/40">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3 md:px-8">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-gradient-eco shadow-glow">
              <Leaf className="size-4 text-primary-foreground" aria-hidden />
            </span>
            <span className="text-gradient">CarbonWise AI</span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link to="/auth" className="text-sm text-muted-foreground hover:text-foreground px-3 py-2">
              Sign in
            </Link>
            <Button asChild className="bg-gradient-eco text-primary-foreground shadow-glow hover:opacity-95">
              <Link to="/auth">Get started</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 -z-10 opacity-40"
            style={{
              backgroundImage: `url(${heroForest})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              maskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
            }}
            aria-hidden
          />
          <div className="mx-auto max-w-6xl px-4 md:px-8 pt-20 pb-24 md:pt-32 md:pb-36 text-center">
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
              <Sparkles className="size-3 text-primary" aria-hidden /> AI-powered sustainability
            </span>
            <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight">
              Know your footprint. <br className="hidden md:block" />
              <span className="text-gradient">Shrink it with AI.</span>
            </h1>
            <p className="mt-5 mx-auto max-w-2xl text-base md:text-lg text-muted-foreground">
              Log a day in 60 seconds. CarbonWise calculates your CO₂, spots your biggest emission sources,
              and gives you specific actions to cut your impact — with rewards for every win.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="bg-gradient-eco text-primary-foreground shadow-glow">
                <Link to="/auth">
                  Start free <ArrowRight className="ml-1 size-4" aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="glass border-border/60">
                <a href="#how">See how it works</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 md:px-8 -mt-12 md:-mt-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { v: "13kg", l: "Daily global average CO₂" },
              { v: "60s", l: "To log a day" },
              { v: "4–6", l: "AI actions per week" },
              { v: "100%", l: "Free during beta" },
            ].map((s) => (
              <div key={s.l} className="glass rounded-2xl p-5 text-center shadow-soft">
                <div className="text-2xl md:text-3xl font-display font-bold text-gradient">{s.v}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-4 md:px-8 py-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center">Built to make sustainability stick</h2>
          <p className="mt-3 text-center text-muted-foreground max-w-2xl mx-auto">
            A clean dashboard, evidence-based math, and an AI advisor that meets you where you are.
          </p>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {[
              { i: BarChart3, t: "Calculator", d: "Transport, electricity, diet, waste, water — all in one quick log using DEFRA/EPA factors." },
              { i: Sparkles, t: "AI Advisor", d: "Personalized recommendations with kg saved, $ saved, and difficulty — based on your real patterns." },
              { i: Target, t: "Goals", d: "Set a reduction target and watch the progress bar fill as your numbers drop." },
              { i: TrendingDown, t: "Insights", d: "Trends and a breakdown of where your emissions come from over time." },
              { i: Trophy, t: "Eco Points & Badges", d: "Earn points and unlock badges for logging streaks and beating averages." },
              { i: Leaf, t: "Privacy-first", d: "Your data is yours. Locked per-user with row-level security." },
            ].map(({ i: Icon, t, d }) => (
              <div key={t} className="glass rounded-2xl p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow">
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-eco shadow-glow">
                  <Icon className="size-5 text-primary-foreground" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 md:px-8 pb-24">
          <div className="glass-strong rounded-3xl p-10 md:p-16 text-center shadow-glow">
            <h2 className="text-3xl md:text-4xl font-bold">Start your first carbon check</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              No credit card. Sign in with Google or email and log a day in under a minute.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="bg-gradient-eco text-primary-foreground shadow-glow">
                <Link to="/auth">Create free account</Link>
              </Button>
            </div>
            <ul className="mt-8 grid sm:grid-cols-3 gap-3 text-sm text-muted-foreground max-w-2xl mx-auto">
              {["AI insights", "Daily streaks", "Reduction goals"].map((f) => (
                <li key={f} className="flex items-center justify-center gap-2">
                  <Check className="size-4 text-primary" aria-hidden /> {f}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/40 py-8">
        <div className="mx-auto max-w-6xl px-4 md:px-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Leaf className="size-4 text-primary" aria-hidden />
            <span>© {new Date().getFullYear()} CarbonWise AI</span>
          </div>
          <div>Made for a greener tomorrow 🌱</div>
        </div>
      </footer>
    </div>
  );
}
