import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { recipeImage, getRecipe, isLight } from "@/data/recipes";
import { logEaten, scaleQty, toggleFav, toggleShop, useStore } from "@/lib/store";
import { Converter } from "@/components/Converter";

export const Route = createFileRoute("/recipes/$id")({
  loader: ({ params }) => {
    const r = getRecipe(params.id);
    if (!r) throw notFound();
    return { name: r.name, blurb: r.blurb };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.name} | Luto Lab` : "Recipe | Luto Lab" },
      { name: "description", content: loaderData?.blurb ?? "Step-by-step recipe" },
      { property: "og:title", content: loaderData ? `${loaderData.name} | Luto Lab` : "Recipe" },
      { property: "og:description", content: loaderData?.blurb ?? "Step-by-step recipe" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Detail,
});

function Detail() {
  const { id } = Route.useParams();
  const r = getRecipe(id)!;
  const s = useStore();
  const [serv, setServ] = useState(r.servings);
  const [metric, setMetric] = useState(false);
  const [calc, setCalc] = useState(false);
  const [checked, setChecked] = useState<number[]>([]);
  const swap = r.lighterSwap ? getRecipe(r.lighterSwap) : undefined;
  const fav = s.favorites.includes(r.id);
  const inList = s.shopping.includes(r.id);

  return (
    <div>
      <div className="relative h-64">
        <img src={recipeImage(r)} alt={r.name} className="h-full w-full rounded-b-[2.5rem] object-cover" />
        <Link to="/recipes" search={{ cat: undefined }} className="glass-bar btn-pill absolute left-4 top-4 !p-2.5">←</Link>
        <button onClick={() => toggleFav(r.id)} className="glass-bar btn-pill absolute right-4 top-4 !p-2.5">{fav ? "❤️" : "🤍"}</button>
        <span className="absolute -bottom-7 left-6 grid h-16 w-16 place-items-center rounded-full bg-card text-4xl shadow-lg">{r.emoji}</span>
      </div>
      <div className="space-y-5 px-5 pt-10">
        <div>
          <h1 className="text-3xl font-bold">{r.name}</h1>
          <p className="text-muted-foreground">{r.blurb}</p>
        </div>
        <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold">
          {[["⏱️", `${r.prep}m prep`], ["🔥", `${r.cook}m cook`], ["🍽️", `${r.servings} serv`], ["⭐", r.difficulty]].map(([e, t]) => (
            <div key={t} className="card-bubbly p-2"><div className="text-xl">{e}</div>{t}</div>
          ))}
        </div>
        <div className="card-bubbly bg-butter p-4">
          <div className="flex items-center justify-between">
            <p className="font-display text-2xl font-bold">{r.kcal} kcal <span className="text-xs font-normal">/ serving (estimated)</span></p>
            {isLight(r) && <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold">🌿 Light</span>}
          </div>
          <p className="mt-1 text-sm">Protein {r.protein}g · Carbs {r.carbs}g · Fat {r.fat}g</p>
          <button onClick={() => logEaten(r.id, r.kcal)} className="btn-pill mt-3 bg-card !py-2 text-sm">🍴 I ate 1 serving</button>
        </div>
        {r.keepsDays && (
          <div className="card-bubbly flex items-center gap-3 bg-mint p-4">
            <span className="text-3xl">🧊</span>
            <div className="text-sm"><b>Keeps for {r.keepsDays} days</b><br />{r.storage}</div>
          </div>
        )}
        {swap && (
          <Link to="/recipes/$id" params={{ id: swap.id }} className="card-bubbly flex items-center gap-3 bg-mint p-4">
            <span className="text-3xl">{swap.emoji}</span>
            <div className="text-sm"><b>Lighter swap:</b> {swap.name}<br />Only {swap.kcal} kcal per serving →</div>
          </Link>
        )}

        <section>
          <h2 className="text-xl font-semibold">Equipment</h2>
          <div className="mt-2 flex flex-wrap gap-2">{r.equipment.map((e) => <span key={e} className="rounded-full bg-peach px-3 py-1.5 text-sm font-bold">{e}</span>)}</div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Ingredients</h2>
          <div className="flex gap-2">
            <div className="flex flex-1 rounded-full bg-muted p-1 text-sm font-bold">
              <button onClick={() => setMetric(false)} className={`flex-1 rounded-full py-1.5 ${!metric ? "bg-primary text-primary-foreground" : ""}`}>🥄 Cups</button>
              <button onClick={() => setMetric(true)} className={`flex-1 rounded-full py-1.5 ${metric ? "bg-primary text-primary-foreground" : ""}`}>⚖️ Grams</button>
            </div>
            <button onClick={() => setCalc(!calc)} className="btn-pill bg-butter !px-3 !py-1.5 text-sm">🧮 Calculator</button>
          </div>
          {calc && <Converter />}
          <div className="flex items-center gap-3">
            <button onClick={() => setServ(Math.max(1, serv - 1))} className="btn-pill btn-primary !h-10 !w-10 !p-0">−</button>
            <span className="font-display text-lg font-bold">{serv} servings</span>
            <button onClick={() => setServ(serv + 1)} className="btn-pill btn-primary !h-10 !w-10 !p-0">+</button>
          </div>
          <ul className="card-bubbly divide-y">
            {r.ingredients.map((ing, idx) => {
              const on = checked.includes(idx);
              const q = scaleQty(metric ? ing.metric : ing.qty, r.servings, serv);
              return (
                <li key={idx}>
                  <button onClick={() => setChecked(on ? checked.filter((x) => x !== idx) : [...checked, idx])} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                    <span className={`grid h-6 w-6 place-items-center rounded-full border-2 border-primary text-xs ${on ? "bg-primary text-primary-foreground" : ""}`}>{on && "✓"}</span>
                    <span className={on ? "text-muted-foreground line-through" : ""}><b>{q} {metric ? ing.metricUnit : ing.unit}</b> {ing.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <button onClick={() => toggleShop(r.id)} className="btn-pill w-full bg-secondary text-secondary-foreground">{inList ? "✓ In shopping list" : "🛒 Add to shopping list"}</button>
        </section>

        <section className="card-bubbly space-y-2 p-4 text-sm">
          <p><b>🧺 Where to find:</b> {r.where}</p>
          <p><b>🔁 Substitutes:</b> {r.subs}</p>
        </section>

          <Link to="/cook/$id" params={{ id: r.id }} search={{ servings: serv, metric }} className="btn-pill btn-primary sticky bottom-24 w-full !py-4 text-lg">👩‍🍳 Start Cook Mode</Link>
      </div>
    </div>
  );
}
