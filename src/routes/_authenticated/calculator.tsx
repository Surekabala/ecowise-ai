import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Car, Bike, Bus, TrainFront, Plane, Zap, Utensils, Trash2, Droplets, Footprints, Sparkles } from "lucide-react";
import { calculate, type CalculatorInput } from "@/lib/carbon";
import { logDay } from "@/lib/log-day.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/calculator")({
  head: () => ({ meta: [{ title: "Calculator — CarbonWise AI" }, { name: "robots", content: "noindex" }] }),
  component: CalculatorPage,
});

const DEFAULT: CalculatorInput = {
  car_km: 0, bike_km: 0, walk_km: 0, bus_km: 0, train_km: 0, flight_km: 0,
  electricity_kwh: 0, diet: "mixed",
  plastic_kg: 0, paper_kg: 0, recycling_kg: 0, water_l: 100,
};

function CalculatorPage() {
  const [v, setV] = useState<CalculatorInput>(DEFAULT);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const log = useServerFn(logDay);

  const breakdown = calculate(v);

  const set = <K extends keyof CalculatorInput>(k: K, val: CalculatorInput[K]) =>
    setV((s) => ({ ...s, [k]: val }));
  const num = (k: keyof CalculatorInput) => (e: React.ChangeEvent<HTMLInputElement>) =>
    set(k as never, Number(e.target.value || 0) as never);

  async function submit() {
    setSubmitting(true);
    try {
      const result = await log({ data: v });
      toast.success(`+${result.earned} EP — logged ${result.record!.total_kg} kg CO₂`);
      if (result.awarded.length) {
        toast.success(`🏆 Unlocked: ${result.awarded.map((a) => a.title).join(", ")}`);
      }
      navigate({ to: "/dashboard" });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to log day");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Carbon Calculator</h1>
        <p className="text-muted-foreground mt-1">Log today&apos;s activities. Numbers are saved instantly.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <Section title="Transport" subtitle="Distance per day in kilometers" icon={<Car className="size-5" />}>
            <NumberInput id="car_km" label="Car" icon={<Car className="size-4" />} value={v.car_km} onChange={num("car_km")} />
            <NumberInput id="bus_km" label="Bus" icon={<Bus className="size-4" />} value={v.bus_km} onChange={num("bus_km")} />
            <NumberInput id="train_km" label="Train" icon={<TrainFront className="size-4" />} value={v.train_km} onChange={num("train_km")} />
            <NumberInput id="flight_km" label="Flight" icon={<Plane className="size-4" />} value={v.flight_km} onChange={num("flight_km")} />
            <NumberInput id="bike_km" label="Bike" icon={<Bike className="size-4" />} value={v.bike_km} onChange={num("bike_km")} />
            <NumberInput id="walk_km" label="Walking" icon={<Footprints className="size-4" />} value={v.walk_km} onChange={num("walk_km")} />
          </Section>

          <Section title="Electricity" subtitle="Daily consumption (kWh)" icon={<Zap className="size-5" />}>
            <NumberInput id="electricity_kwh" label="kWh today" value={v.electricity_kwh} onChange={num("electricity_kwh")} />
          </Section>

          <Section title="Diet" subtitle="Pick what best fits today" icon={<Utensils className="size-5" />}>
            <RadioGroup
              value={v.diet}
              onValueChange={(val) => set("diet", val as CalculatorInput["diet"])}
              className="grid grid-cols-2 gap-3"
            >
              {[
                { v: "vegan", l: "Vegan" },
                { v: "vegetarian", l: "Vegetarian" },
                { v: "mixed", l: "Mixed" },
                { v: "meat", l: "Meat-heavy" },
              ].map((opt) => (
                <Label
                  key={opt.v}
                  htmlFor={`diet-${opt.v}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-input/30 px-3 py-2.5 cursor-pointer hover:bg-accent/20 has-[input:checked]:bg-gradient-eco has-[input:checked]:text-primary-foreground has-[input:checked]:border-transparent transition"
                >
                  <RadioGroupItem value={opt.v} id={`diet-${opt.v}`} className="sr-only" />
                  {opt.l}
                </Label>
              ))}
            </RadioGroup>
          </Section>

          <Section title="Waste" subtitle="Kilograms today" icon={<Trash2 className="size-5" />}>
            <NumberInput id="plastic_kg" label="Plastic" value={v.plastic_kg} onChange={num("plastic_kg")} />
            <NumberInput id="paper_kg" label="Paper" value={v.paper_kg} onChange={num("paper_kg")} />
            <NumberInput id="recycling_kg" label="Recycled" value={v.recycling_kg} onChange={num("recycling_kg")} />
          </Section>

          <Section title="Water" subtitle="Liters today" icon={<Droplets className="size-5" />}>
            <NumberInput id="water_l" label="Liters" value={v.water_l} onChange={num("water_l")} />
          </Section>
        </div>

        <aside className="lg:sticky lg:top-6 self-start">
          <Card className="glass-strong shadow-glow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="size-5 text-primary" /> Live total</CardTitle>
              <CardDescription>Updates as you type</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-center py-4">
                <div className="text-5xl font-display font-bold text-gradient">{breakdown.total_kg.toFixed(1)}</div>
                <div className="text-xs text-muted-foreground mt-1">kg CO₂e today</div>
              </div>
              <Row label="Transport" v={breakdown.transport_kg} />
              <Row label="Electricity" v={breakdown.electricity_kg} />
              <Row label="Food" v={breakdown.food_kg} />
              <Row label="Waste" v={breakdown.waste_kg} />
              <Row label="Water" v={breakdown.water_kg} />
              <Button onClick={submit} disabled={submitting} className="w-full bg-gradient-eco text-primary-foreground shadow-glow mt-2">
                {submitting ? "Logging…" : "Log today"}
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Section({ title, subtitle, icon, children }: { title: string; subtitle: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Card className="glass">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">{icon} {title}</CardTitle>
        <CardDescription>{subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{children}</CardContent>
    </Card>
  );
}

function NumberInput({ id, label, value, onChange, icon }: { id: string; label: string; value: number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; icon?: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs text-muted-foreground flex items-center gap-1.5">
        {icon}{label}
      </Label>
      <Input id={id} type="number" inputMode="decimal" min={0} step="0.1" value={value} onChange={onChange} />
    </div>
  );
}

function Row({ label, v }: { label: string; v: number }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium tabular-nums">{v.toFixed(2)} kg</span>
    </div>
  );
}
