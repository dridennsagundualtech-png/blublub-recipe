import { Bullets } from "@/components/Bullets";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ChefHat, Clock, Pencil, Trash2, Users, UtensilsCrossed, X } from "lucide-react";
import { deleteMy, useMyRecipe } from "@/lib/myRecipes";
import { Mascot } from "@/components/Mascot";

export const Route = createFileRoute("/my-recipes/$id")({
  head: () => ({
    meta: [
      { title: "My Recipe | Luto Lab" },
      { name: "description", content: "One of your own saved recipes." },
      { property: "og:title", content: "My Recipe | Luto Lab" },
      { property: "og:description", content: "One of your own saved recipes." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: View,
});

function View() {
  const { id } = Route.useParams();
  const r = useMyRecipe(id);
  const nav = useNavigate();
  const [cook, setCook] = useState<number | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);

  if (r === undefined) return null;
  if (r === null) return (
    <div className="px-5 pt-10">
      <Mascot msg="That recipe isn't on this phone anymore.">
        <Link to="/my-recipes" className="btn btn-quiet !py-2 text-sm"><ArrowLeft className="h-4 w-4" /> My recipes</Link>
      </Mascot>
    </div>
  );

  if (cook !== null) {
    const s = r.steps[cook];
    return (
      <div className="flex min-h-dvh flex-col gap-5 px-5 pb-32 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-3">
          <button onClick={() => setCook(null)} aria-label="Exit cook mode" className="btn-icon bg-muted"><X className="h-5 w-5" /></button>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${(Math.min(cook + 1, r.steps.length) / r.steps.length) * 100}%` }} />
          </div>
          <span className="num text-sm text-muted-foreground">{Math.min(cook + 1, r.steps.length)}/{r.steps.length}</span>
        </div>
        {s ? (<>
          {s.photo && <img src={s.photo} alt="" className="max-h-80 w-full rounded-2xl object-cover" />}
          <p className="eyebrow">Step {cook + 1}</p>
          <Bullets items={s.text.split("\n")} className="font-display text-2xl leading-snug" />
          <div className="mt-auto grid grid-cols-2 gap-3">
            <button disabled={cook === 0} onClick={() => setCook(cook - 1)} className="btn btn-quiet !py-4"><ArrowLeft className="h-4 w-4" /> Back</button>
            <button onClick={() => setCook(cook + 1)} className="btn btn-primary !py-4">{cook + 1 === r.steps.length ? "Finish" : <>Next <ArrowRight className="h-4 w-4" /></>}</button>
          </div>
        </>) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <p className="eyebrow">Done</p>
            <h1 className="text-4xl">{r.name}, made.</h1>
            <button onClick={() => setCook(null)} className="btn btn-primary mt-6 w-full !py-4">Back to recipe</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <article className="space-y-9 pb-10">
      <div className="relative">
        {r.photo ? <img src={r.photo} alt={r.name} className="aspect-[4/3] w-full object-cover" />
          : <div className="grid aspect-[4/3] place-items-center bg-muted text-muted-foreground"><UtensilsCrossed className="h-12 w-12" strokeWidth={1} /></div>}
        <Link to="/my-recipes" aria-label="Back to my recipes" className="btn-icon glass-bar absolute left-4 top-[max(1rem,env(safe-area-inset-top))]"><ArrowLeft className="h-5 w-5" /></Link>
      </div>
      <header className="px-5">
        <p className="eyebrow">Your recipe</p>
        <h1 className="mt-1.5 text-[2.25rem] leading-[1.05]">{r.name}</h1>
        {r.notes && <p className="mt-2 max-w-[38ch] text-muted-foreground">{r.notes}</p>}
        <p className="num mt-4 flex gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4" /> {r.servings} servings</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {r.minutes} min</span>
        </p>
        <button onClick={() => setCook(0)} className="btn btn-primary mt-5 w-full !py-4"><ChefHat className="h-5 w-5" /> Start cook mode</button>
      </header>
      {r.ingredients.length > 0 && (
        <section className="px-5">
          <h2 className="text-2xl">Ingredients</h2>
          <Bullets items={r.ingredients} className="mt-3" />
        </section>
      )}
      <section className="px-5">
        <h2 className="text-2xl">Method</h2>
        <ol className="mt-4 space-y-6">
          {r.steps.map((s, i) => (
            <li key={i} className="flex gap-4">
              <span className="num font-display text-2xl leading-none text-primary/80 italic">{i + 1}</span>
              <div className="flex-1 space-y-3">
                {s.photo && <img src={s.photo} alt="" className="w-full rounded-xl object-cover" />}
                <Bullets items={s.text.split("\n")} />
              </div>
            </li>
          ))}
        </ol>
      </section>
      <div className="flex gap-3 border-t px-5 pt-5">
        <Link to="/my-recipes/new" search={{ edit: r.id }} className="btn btn-quiet flex-1"><Pencil className="h-4 w-4" /> Edit</Link>
        {confirmDel ? (
          <button onClick={async () => { await deleteMy(r.id); nav({ to: "/my-recipes" }); }} onBlur={() => setConfirmDel(false)}
            className="btn flex-1 bg-destructive text-destructive-foreground" autoFocus>Tap again to delete</button>
        ) : (
          <button onClick={() => setConfirmDel(true)} className="btn btn-quiet flex-1 text-destructive"><Trash2 className="h-4 w-4" /> Delete</button>
        )}
      </div>
    </article>
  );
}
