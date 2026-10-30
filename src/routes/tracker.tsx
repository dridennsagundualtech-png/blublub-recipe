import { createFileRoute } from "@tanstack/react-router";
import { getRecipe } from "@/data/recipes";
import { today, update, useStore } from "@/lib/store";
import { Mascot } from "@/components/Mascot";

export const Route = createFileRoute("/tracker")({
  head: () => ({
    meta: [
      { title: "Calorie Tracker | Luto Lab" },
      { name: "description", content: "Set a daily calorie target and log the recipes you ate today." },
      { property: "og:title", content: "Calorie Tracker | Luto Lab" },
      { property: "og:description", content: "Simple daily calorie log from your recipes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Tracker,
});

function Tracker() {
  const s = useStore();
  const items = s.log.filter((l) => l.date === today());
  const total = items.reduce((a, b) => a + b.kcal, 0);
  const pct = Math.min(100, (total / s.target) * 100);
  return (
    <div className="space-y-5 px-5 pt-6">
      <h1 className="text-3xl font-bold">Tracker 🥗</h1>
      <div className="card-bubbly space-y-3 bg-butter p-5">
        <p className="font-display text-4xl font-bold">{total} <span className="text-lg">/ {s.target} kcal</span></p>
        <div className="h-4 overflow-hidden rounded-full bg-card"><div className={`h-full rounded-full transition-all ${total > s.target ? "bg-destructive" : "bg-primary"}`} style={{ width: `${pct}%` }} /></div>
        <p className="text-sm font-semibold">{total > s.target ? "A bit over today, and that's okay! 💛" : `${s.target - total} kcal left. You're doing great!`}</p>
      </div>
      <label className="card-bubbly flex items-center justify-between p-4 font-bold">
        🎯 Daily target
        <input type="number" inputMode="numeric" value={s.target} onChange={(e) => update((x) => ({ ...x, target: Math.max(0, Number(e.target.value) || 0) }))}
          className="w-28 rounded-full border bg-background px-4 py-2 text-right" />
      </label>
      <h2 className="text-xl font-semibold">Cooked today</h2>
      {items.length ? (
        <ul className="card-bubbly divide-y">
          {items.map((l) => { const r = getRecipe(l.recipeId); return (
            <li key={l.id} className="flex items-center gap-3 px-4 py-3">
              <span className="text-2xl">{r?.emoji}</span><span className="flex-1 font-semibold">{r?.name}</span><b>{l.kcal}</b>
              <button aria-label="Remove" onClick={() => update((x) => ({ ...x, log: x.log.filter((y) => y.id !== l.id) }))} className="btn-pill !p-1 text-muted-foreground">✕</button>
            </li>); })}
        </ul>
      ) : <Mascot msg="Nothing logged yet. Tap “I ate 1 serving” on a recipe!" />}
    </div>
  );
}
