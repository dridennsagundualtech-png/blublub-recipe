import { createFileRoute, Link } from "@tanstack/react-router";
import { X } from "lucide-react";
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

const sectionLabel: Record<Section, string> = { meat: "Meat & fish", vegetables: "Vegetables", baking: "Baking", dairy: "Eggs & dairy", pantry: "Pantry" };

function Profile() {
  const s = useStore();
  const done = Object.keys(s.completed).length;
  const level = done >= 5 ? "Advanced cook" : done >= 2 ? "Home cook" : "Just starting";
  const favs = s.favorites.map(getRecipe).filter(Boolean);
  const grouped: Partial<Record<Section, string[]>> = {};
  s.shopping.map(getRecipe).forEach((r) => r?.ingredients.forEach((ing) => {
    (grouped[ing.section] ??= []).push(`${ing.qty} ${ing.unit} ${ing.name}`);
  }));
  return (
    <div className="space-y-10 px-5 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <header>
        <p className="eyebrow">{level}</p>
        <h1 className="mt-1 text-[2.125rem] leading-none">My kitchen</h1>
        <div className="mt-6 flex items-end gap-3">
          <p className="num font-display text-5xl leading-none">{done}<span className="text-2xl text-muted-foreground">/{recipes.length}</span></p>
          <p className="pb-1 text-sm text-muted-foreground">recipes cooked</p>
        </div>
        <div className="mt-3 flex gap-1" aria-hidden>
          {recipes.map((r) => <span key={r.id} className={`h-1.5 flex-1 rounded-full ${s.completed[r.id] ? "bg-primary" : "bg-muted"}`} />)}
        </div>
      </header>

      <section>
        <h2 className="text-xl">Saved</h2>
        {favs.length ? <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-6">{favs.map((r) => <RecipeCard key={r!.id} r={r!} />)}</div>
          : <Mascot className="mt-3" msg="Tap the heart on any recipe to keep it here." />}
      </section>

      <section>
        <h2 className="text-xl">Shopping list</h2>
        {s.shopping.length ? (
          <>
            <div className="mt-3 flex flex-wrap gap-2">{s.shopping.map((id) => { const r = getRecipe(id); return r && (
              <button key={id} onClick={() => toggleShop(id)} aria-label={`Remove ${r.name} from list`} className="chip hover:text-foreground">{r.name} <X className="h-3 w-3" /></button>
            ); })}</div>
            <div className="mt-5 space-y-6">
              {(Object.keys(sectionLabel) as Section[]).filter((k) => grouped[k]).map((k) => (
                <div key={k}>
                  <h3 className="eyebrow">{sectionLabel[k]}</h3>
                  <ul className="mt-2 divide-y border-y text-sm">{grouped[k]!.map((l, n) => (
                    <li key={n}><label className="flex cursor-pointer items-center gap-3 py-2.5 has-[:checked]:text-muted-foreground has-[:checked]:line-through">
                      <input type="checkbox" className="h-4 w-4 accent-[var(--color-primary)]" />{l}
                    </label></li>
                  ))}</ul>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">Add recipes from their page and the ingredients collect here, grouped by aisle. <Link to="/recipes" search={{ cat: undefined }} className="font-medium text-foreground underline underline-offset-4">Browse recipes</Link></p>
        )}
      </section>

      <section>
        <h2 className="text-xl">Settings</h2>
        <div className="mt-2 border-y"><ThemeToggle /></div>
      </section>
    </div>
  );
}
