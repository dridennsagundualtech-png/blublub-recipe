import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PenLine, Search, X } from "lucide-react";
import { categories, recipes, type Category } from "@/data/recipes";
import { RecipeCard } from "@/components/RecipeCard";
import { Mascot } from "@/components/Mascot";

export const Route = createFileRoute("/recipes/")({
  validateSearch: (s: Record<string, unknown>): { cat?: Category | undefined } => (s["cat"] ? { cat: s["cat"] as Category } : {}),
  head: () => ({
    meta: [
      { title: "Recipes | Luto Lab" },
      { name: "description", content: "Browse Filipino, baking and light recipes. Search by name or ingredients you have." },
      { property: "og:title", content: "Recipes | Luto Lab" },
      { property: "og:description", content: "Filipino classics, baking and calorie-smart meals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Recipes,
});

const ranges = [
  { label: "Any kcal", min: 0, max: 9999 },
  { label: "Under 300", min: 0, max: 300 },
  { label: "300–450", min: 300, max: 450 },
  { label: "450+", min: 450, max: 9999 },
];

function Recipes() {
  const { cat } = Route.useSearch();
  const nav = Route.useNavigate();
  const [q, setQ] = useState("");
  const [range, setRange] = useState(0);
  const terms = q.toLowerCase().split(",").map((t) => t.trim()).filter(Boolean);
  const list = recipes.filter((r) => {
    if (cat && r.category !== cat) return false;
    const rg = ranges[range]!;
    if (r.kcal < rg.min || r.kcal >= rg.max) return false;
    if (!terms.length) return true;
    return terms.every((t) => r.name.toLowerCase().includes(t) || r.ingredients.some((i) => i.name.toLowerCase().includes(t)));
  });
  return (
    <div className="pt-[max(1.5rem,env(safe-area-inset-top))]">
      <header className="flex items-end justify-between px-5">
        <div>
          <p className="eyebrow num">{recipes.length} recipes</p>
          <h1 className="mt-1 text-[2.125rem] leading-none">Recipes</h1>
        </div>
        <Link to="/my-recipes" className="btn btn-quiet !px-3 !py-2 text-sm"><PenLine className="h-4 w-4" /> My recipes</Link>
      </header>

      <div className="glass-bar sticky top-0 z-30 mt-5 space-y-3 px-5 py-3">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Dish or ingredients — chicken, ginger"
            aria-label="Search recipes" className="field !rounded-full !pl-10 !pr-10" />
          {q && <button aria-label="Clear search" onClick={() => setQ("")} className="btn-icon absolute right-1 top-1/2 !h-8 !w-8 -translate-y-1/2 text-muted-foreground"><X className="h-4 w-4" /></button>}
        </label>
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none]">
          <button className="chip" aria-pressed={!cat} onClick={() => nav({ search: { cat: undefined } })}>All</button>
          {categories.map((c) => <button key={c.id} className="chip" aria-pressed={cat === c.id} onClick={() => nav({ search: { cat: c.id } })}>{c.name}</button>)}
          <span className="mx-1 w-px shrink-0 bg-border" />
          {ranges.map((r, i) => <button key={r.label} className="chip" aria-pressed={range === i} onClick={() => setRange(i)}>{r.label}</button>)}
        </div>
      </div>

      <div className="px-5 pt-3">
        {list.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-6">{list.map((r) => <RecipeCard key={r.id} r={r} />)}</div>
        ) : (
          <Mascot className="mt-6" msg="No recipes match that. Try fewer ingredients or another category.">
            <button className="btn btn-quiet !py-2 text-sm" onClick={() => { setQ(""); setRange(0); nav({ search: { cat: undefined } }); }}>Clear filters</button>
          </Mascot>
        )}
      </div>
    </div>
  );
}
