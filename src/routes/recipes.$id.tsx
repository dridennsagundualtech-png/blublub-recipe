import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Calculator, Check, ChefHat, Heart, Leaf, Minus, Plus, ShoppingBasket, Snowflake, Utensils } from "lucide-react";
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
  const [logged, setLogged] = useState(false);
  const swap = r.lighterSwap ? getRecipe(r.lighterSwap) : undefined;
  const fav = s.favorites.includes(r.id);
  const inList = s.shopping.includes(r.id);
  const facts: [string, string][] = [["Prep", `${r.prep} min`], ["Cook", `${r.cook} min`], ["Serves", `${r.servings}`], ["Level", r.difficulty]];

  return (
    <article>
      <div className="relative">
        <img src={recipeImage(r)} alt={r.name} className="aspect-[4/3.4] w-full object-cover" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />
        <div className="absolute inset-x-4 top-[max(1rem,env(safe-area-inset-top))] flex justify-between">
          <Link to="/recipes" search={{ cat: undefined }} aria-label="Back to recipes" className="btn-icon glass-bar"><ArrowLeft className="h-5 w-5" /></Link>
          <button onClick={() => toggleFav(r.id)} aria-pressed={fav} aria-label={fav ? "Remove from favorites" : "Save to favorites"} className="btn-icon glass-bar">
            <Heart className={`h-5 w-5 ${fav ? "fill-primary text-primary" : ""}`} />
          </button>
        </div>
      </div>

      <div className="relative -mt-6 space-y-9 rounded-t-3xl bg-background px-5 pt-7">
        <header>
          <p className="eyebrow flex items-center gap-2">
            {r.category === "mealprep" ? "Meal prep" : r.category === "light" ? "Light meal" : r.category === "baking" ? "Baking" : "Filipino"}
            {isLight(r) && <span className="inline-flex items-center gap-1 normal-case tracking-normal text-herb"><Leaf className="h-3 w-3" /> Light</span>}
          </p>
          <h1 className="mt-1.5 text-[2.25rem] leading-[1.05]">{r.name}</h1>
          <p className="mt-2 max-w-[38ch] text-muted-foreground">{r.blurb}</p>
          <dl className="mt-5 grid grid-cols-4 divide-x border-y py-3">
            {facts.map(([k, v]) => (
              <div key={k} className="px-2 first:pl-0">
                <dt className="eyebrow !text-[10px]">{k}</dt>
                <dd className="num mt-0.5 text-sm font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section className="surface p-4">
          <div className="flex items-baseline justify-between">
            <p className="num font-display text-3xl">{r.kcal}<span className="ml-1 font-sans text-sm text-muted-foreground">kcal / serving</span></p>
            <button onClick={() => { logEaten(r.id, r.kcal); setLogged(true); setTimeout(() => setLogged(false), 1800); }}
              className="btn btn-quiet !px-3 !py-1.5 text-sm">
              {logged ? <><Check className="h-4 w-4" /> Logged</> : <><Utensils className="h-4 w-4" /> Log a serving</>}
            </button>
          </div>
          <div className="num mt-3 grid grid-cols-3 gap-2 text-xs text-muted-foreground">
            {([["Protein", r.protein], ["Carbs", r.carbs], ["Fat", r.fat]] as const).map(([k, v]) => (
              <div key={k}><span className="block text-sm font-medium text-foreground">{v} g</span>{k}</div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-muted-foreground">Estimated values.</p>
        </section>

        {(r.keepsDays || swap) && (
          <div className="space-y-3">
            {r.keepsDays && (
              <div className="flex gap-3 border-l-2 border-primary/60 pl-3 text-sm">
                <Snowflake className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <p><span className="font-medium">Keeps {r.keepsDays} days.</span> <span className="text-muted-foreground">{r.storage}</span></p>
              </div>
            )}
            {swap && (
              <Link to="/recipes/$id" params={{ id: swap.id }} className="group flex items-center gap-3 rounded-xl bg-tint p-3">
                <img src={recipeImage(swap)} alt="" className="h-14 w-14 rounded-lg object-cover" />
                <div className="flex-1 text-sm">
                  <p className="eyebrow !text-[10px]">Lighter swap</p>
                  <p className="font-medium">{swap.name} <span className="num text-muted-foreground">· {swap.kcal} kcal</span></p>
                </div>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        )}

        <section>
          <div className="flex items-end justify-between gap-3">
            <h2 className="text-2xl">Ingredients</h2>
            <div className="flex items-center gap-1 rounded-full border p-0.5">
              <button aria-label="Fewer servings" onClick={() => setServ(Math.max(1, serv - 1))} className="btn-icon !h-8 !w-8 hover:bg-muted"><Minus className="h-4 w-4" /></button>
              <span className="num min-w-[4.5rem] text-center text-sm font-medium">{serv} {serv === 1 ? "serving" : "servings"}</span>
              <button aria-label="More servings" onClick={() => setServ(serv + 1)} className="btn-icon !h-8 !w-8 hover:bg-muted"><Plus className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <div role="radiogroup" aria-label="Units" className="flex rounded-lg bg-muted p-0.5 text-xs font-medium">
              {([[false, "Cups"], [true, "Grams"]] as const).map(([m, l]) => (
                <button key={l} role="radio" aria-checked={metric === m} onClick={() => setMetric(m)}
                  className={`rounded-md px-3 py-1.5 transition-colors ${metric === m ? "bg-card lift" : "text-muted-foreground"}`}>{l}</button>
              ))}
            </div>
            <button onClick={() => setCalc(!calc)} aria-expanded={calc} className="chip" aria-pressed={calc}><Calculator className="h-3.5 w-3.5" /> Converter</button>
          </div>
          {calc && <div className="mt-3"><Converter /></div>}
          <ul className="mt-4 divide-y border-y">
            {r.ingredients.map((ing, idx) => {
              const on = checked.includes(idx);
              const q = scaleQty(metric ? ing.metric : ing.qty, r.servings, serv);
              return (
                <li key={idx}>
                  <button onClick={() => setChecked(on ? checked.filter((x) => x !== idx) : [...checked, idx])} aria-pressed={on}
                    className="flex w-full items-baseline gap-3 py-3 text-left">
                    <span className={`num w-20 shrink-0 text-sm font-medium transition-colors ${on ? "text-muted-foreground/60" : "text-primary"}`}>{q} {metric ? ing.metricUnit : ing.unit}</span>
                    <span className={`flex-1 transition-colors ${on ? "text-muted-foreground/60 line-through" : ""}`}>{ing.name}</span>
                    <span className={`grid h-5 w-5 shrink-0 place-items-center self-center rounded-full border transition-colors ${on ? "border-foreground bg-foreground text-background" : ""}`}>{on && <Check className="h-3 w-3" />}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <button onClick={() => toggleShop(r.id)} aria-pressed={inList} className="btn btn-quiet mt-4 w-full">
            {inList ? <><Check className="h-4 w-4" /> On your shopping list</> : <><ShoppingBasket className="h-4 w-4" /> Add to shopping list</>}
          </button>
        </section>

        <section>
          <h2 className="text-2xl">Good to know</h2>
          <dl className="mt-3 space-y-4 text-sm">
            <div><dt className="font-medium">Equipment</dt><dd className="mt-0.5 text-muted-foreground">{r.equipment.join(", ")}</dd></div>
            <div><dt className="font-medium">Where to find</dt><dd className="mt-0.5 text-muted-foreground">{r.where}</dd></div>
            <div><dt className="font-medium">Substitutes</dt><dd className="mt-0.5 text-muted-foreground">{r.subs}</dd></div>
          </dl>
        </section>

        <div className="sticky bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 pb-3">
          <Link to="/cook/$id" params={{ id: r.id }} search={{ servings: serv, metric }} className="btn btn-primary w-full !py-4 text-base lift">
            <ChefHat className="h-5 w-5" /> Start cook mode
          </Link>
        </div>
      </div>
    </article>
  );
}
