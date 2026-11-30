import { createFileRoute, Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { getRecipe, recipeImage } from "@/data/recipes";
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
  const over = total > s.target;
  const pct = Math.min(100, (total / Math.max(1, s.target)) * 100);
  return (
    <div className="space-y-10 px-5 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <header>
        <p className="eyebrow">{new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</p>
        <h1 className="mt-1 text-[2.125rem] leading-none">Tracker</h1>
      </header>

      <section>
        <p className="num font-display text-[4rem] leading-none tracking-tight">{total.toLocaleString()}</p>
        <p className="num mt-1 text-sm text-muted-foreground">of {s.target.toLocaleString()} kcal today</p>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-muted">
          <div className={`h-full rounded-full transition-[width] duration-700 ${over ? "bg-destructive" : "bg-primary"}`} style={{ width: `${pct}%` }} />
        </div>
        <p className="num mt-2 text-sm">{over ? `${(total - s.target).toLocaleString()} kcal over. One day doesn't undo the week.` : `${(s.target - total).toLocaleString()} kcal left.`}</p>
      </section>

      <label className="flex items-center justify-between gap-4 border-y py-3">
        <span className="text-sm font-medium">Daily target</span>
        <span className="flex items-center gap-2">
          <input type="number" inputMode="numeric" value={s.target} onChange={(e) => update((x) => ({ ...x, target: Math.max(0, Number(e.target.value) || 0) }))}
            className="field num !w-24 !py-2 text-right" />
          <span className="text-sm text-muted-foreground">kcal</span>
        </span>
      </label>

      <section>
        <h2 className="text-xl">Eaten today</h2>
        {items.length ? (
          <ul className="mt-3 divide-y">
            {items.map((l) => { const r = getRecipe(l.recipeId); return (
              <li key={l.id} className="flex items-center gap-3 py-3">
                {r && <img src={recipeImage(r)} alt="" className="h-11 w-11 rounded-lg object-cover" />}
                <span className="flex-1 font-medium">{r?.name}</span>
                <span className="num text-sm text-muted-foreground">{l.kcal} kcal</span>
                <button aria-label={`Remove ${r?.name}`} onClick={() => update((x) => ({ ...x, log: x.log.filter((y) => y.id !== l.id) }))} className="btn-icon !h-8 !w-8 text-muted-foreground hover:bg-muted"><X className="h-4 w-4" /></button>
              </li>); })}
          </ul>
        ) : (
          <Mascot className="mt-3" msg="Nothing logged yet. Open a recipe and tap “Log a serving”.">
            <Link to="/recipes" search={{ cat: undefined }} className="btn btn-quiet !py-2 text-sm">Browse recipes</Link>
          </Mascot>
        )}
      </section>
    </div>
  );
}
