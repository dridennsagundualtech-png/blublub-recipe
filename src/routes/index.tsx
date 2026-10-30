import { createFileRoute, Link } from "@tanstack/react-router";
import { categories, recipes } from "@/data/recipes";
import { RecipeCard } from "@/components/RecipeCard";
import { Mascot } from "@/components/Mascot";
import { Converter } from "@/components/Converter";
import { today, useStore } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Luto Lab: Learn to cook Filipino food step by step" },
      { name: "description", content: "A friendly cooking teacher for Filipino dishes, baking and light meals, with step-by-step Cook Mode." },
      { property: "og:title", content: "Luto Lab: your patient kitchen teacher" },
      { property: "og:description", content: "Cook adobo, bake pandesal and eat light with guided Cook Mode." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const s = useStore();
  const eaten = s.log.filter((l) => l.date === today()).reduce((a, b) => a + b.kcal, 0);
  const picks = ["chicken-adobo", "banana-bread", "sinigang-isda", "choco-crinkles"].map((id) => recipes.find((r) => r.id === id)!);
  return (
    <div className="space-y-6 px-5 pt-6">
      <header>
        <p className="text-sm font-bold text-muted-foreground">Kumusta, chef! 👋</p>
        <h1 className="text-3xl font-bold">What shall we cook today?</h1>
      </header>
      <Mascot size={84} msg="You got this! Pick a recipe and I'll guide you, one step at a time. 🍳" />
      <Link to="/tracker" className="card-bubbly flex items-center justify-between bg-butter p-4">
        <div><p className="text-xs font-bold">Today's calories</p><p className="font-display text-2xl font-bold">{eaten} / {s.target} kcal</p></div>
        <span className="text-3xl">📊</span>
      </Link>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Categories</h2>
        <div className="grid grid-cols-3 gap-3">
          {categories.map((c) => (
            <Link key={c.id} to="/recipes" search={{ cat: c.id }} className="card-bubbly btn-pill flex-col !p-3 text-center">
              <span className="text-3xl">{c.emoji}</span>
              <span className="text-xs">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Kitchen tools 🧮</h2>
        <Converter />
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Start here ✨</h2>
        <div className="grid grid-cols-2 gap-3">{picks.map((r) => <RecipeCard key={r.id} r={r} />)}</div>
      </section>
    </div>
  );
}
