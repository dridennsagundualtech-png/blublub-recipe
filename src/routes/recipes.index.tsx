import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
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
  { label: "All", min: 0, max: 9999 },
  { label: "< 300", min: 0, max: 300 },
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
  const chip = (on: boolean) => `btn-pill !px-3 !py-1.5 text-xs ${on ? "btn-primary" : "bg-muted"}`;
  return (
    <div className="space-y-4 px-5 pt-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Recipes 📖</h1>
        <Link to="/my-recipes" className="btn-pill bg-butter !px-4 !py-2 text-sm">✍️ My Recipes</Link>
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or ingredients (e.g. chicken, ginger)"
        className="w-full rounded-full border bg-card px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button className={chip(!cat)} onClick={() => nav({ search: { cat: undefined } })}>All</button>
        {categories.map((c) => <button key={c.id} className={chip(cat === c.id)} onClick={() => nav({ search: { cat: c.id } })}>{c.emoji} {c.name}</button>)}
      </div>
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs font-bold text-muted-foreground">kcal</span>
        {ranges.map((r, i) => <button key={r.label} className={chip(range === i)} onClick={() => setRange(i)}>{r.label}</button>)}
      </div>
      {list.length ? (
        <div className="grid grid-cols-2 gap-3">{list.map((r) => <RecipeCard key={r.id} r={r} />)}</div>
      ) : (
        <Mascot className="pt-6" msg="Hmm, no recipes match. Try another ingredient!" />
      )}
    </div>
  );
}
