import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import {
  LayoutDashboard,
  Calculator,
  Target,
  Sparkles,
  User,
  Leaf,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/calculator", label: "Calculator", icon: Calculator },
  { to: "/goals", label: "Goals", icon: Target },
  { to: "/insights", label: "AI Insights", icon: Sparkles },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    router.navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-dvh flex flex-col md:flex-row">
      {/* Sidebar (desktop) */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col glass-strong border-r border-border/60 p-4 sticky top-0 h-dvh">
        <Brand />
        <nav className="mt-8 flex-1 space-y-1" aria-label="Main">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-gradient-eco text-primary-foreground shadow-glow"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/20"
                }`}
              >
                <Icon className="size-4" aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Button variant="ghost" onClick={signOut} className="justify-start gap-2">
          <LogOut className="size-4" aria-hidden /> Sign out
        </Button>
      </aside>

      {/* Mobile top bar */}
      <header className="md:hidden flex items-center justify-between glass-strong border-b border-border/60 px-4 py-3 sticky top-0 z-20">
        <Brand />
        <Button
          variant="ghost"
          size="icon"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </header>

      {open && (
        <div className="md:hidden glass-strong border-b border-border/60 p-3 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-accent/20"
              >
                <Icon className="size-4" aria-hidden /> {item.label}
              </Link>
            );
          })}
          <Button variant="ghost" onClick={signOut} className="w-full justify-start gap-2">
            <LogOut className="size-4" /> Sign out
          </Button>
        </div>
      )}

      <main className="flex-1 min-w-0">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-10">{children}</div>
      </main>
    </div>
  );
}

function Brand() {
  return (
    <Link to="/dashboard" className="flex items-center gap-2 font-display font-semibold text-lg">
      <span className="inline-flex size-8 items-center justify-center rounded-lg bg-gradient-eco shadow-glow">
        <Leaf className="size-4 text-primary-foreground" aria-hidden />
      </span>
      <span className="text-gradient">CarbonWise</span>
    </Link>
  );
}
