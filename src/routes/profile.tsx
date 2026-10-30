import { createFileRoute, Link } from "@tanstack/react-router";
import { getRecipe, recipes, type Section } from "@/data/recipes";
import { toggleShop, useStore } from "@/lib/store";
import { RecipeCard } from "@/components/RecipeCard";
import { Mascot } from "@/components/Mascot";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Kitchen | Luto Lab" },
      { name: "description", content: "Your favorites, cooking progress and shopping list." },
      { property: "og:title", content: "My Kitchen | Luto Lab" },
      { property: "og:description", content: "Favorites, progress and shopping list." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Profile,
});

const sectionLabel: Record<Section, string> = { meat: "🥩 Meat & Fish", vegetables: "🥬 Vegetables", baking: "🧁 Baking", dairy: "🥚 Eggs & Dairy", pantry: "🫙 Pantry" };

function Profile() {
  const s = useStore();
  const done = Object.keys(s.completed).length;
  const level = done >= 5 ? "Advanced chef 👑" : done >= 2 ? "Home cook 🍳" : "Kitchen newbie 🌱";
  const favs = s.favorites.map(getRecipe).filter(Boolean);
  const grouped: Partial<Record<Section, string[]>> = {};
  s.shopping.map(getRecipe).forEach((r) => r?.ingredients.forEach((ing) => {
    const line = `${ing.qty} ${ing.unit} ${ing.name}`;
    (grouped[ing.section] ??= []).push(line);
  }));
  return (
    <div className="space-y-6 px-5 pt-6">
      <h1 className="text-3xl font-bold">My Kitchen 🧑‍🍳</h1>
      <ThemeToggle />
      <div className="card-bubbly bg-peach p-5">
        <p className="text-sm font-bold">{level}</p>
        <p className="font-display text-3xl font-bold">{done} / {recipes.length} cooked</p>
      </div>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Favorites ❤️</h2>
        {favs.length ? <div className="grid grid-cols-2 gap-3">{favs.map((r) => <RecipeCard key={r!.id} r={r!} />)}</div>
          : <Mascot size={64} msg="Tap the heart on a recipe to save it here." />}
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Shopping list 🛒</h2>
        {s.shopping.length ? (
          <>
            <div className="flex flex-wrap gap-2">{s.shopping.map((id) => { const r = getRecipe(id); return r && <button key={id} onClick={() => toggleShop(id)} className="btn-pill bg-muted !px-3 !py-1.5 text-xs">{r.emoji} {r.name} ✕</button>; })}</div>
            {(Object.keys(sectionLabel) as Section[]).filter((k) => grouped[k]).map((k) => (
              <div key={k} className="card-bubbly p-4">
                <h3 className="font-semibold">{sectionLabel[k]}</h3>
                <ul className="mt-2 space-y-1 text-sm">{grouped[k]!.map((l, n) => <li key={n}>• {l}</li>)}</ul>
              </div>
            ))}
          </>
        ) : <p className="text-sm text-muted-foreground">Add recipes from their page. <Link to="/recipes" search={{ cat: undefined }} className="font-bold text-primary">Browse →</Link></p>}
      </section>
    </div>
  );
}
