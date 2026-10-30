import { Bullets } from "@/components/Bullets";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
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

  if (r === undefined) return null;
  if (r === null) return <div className="px-5 pt-10"><Mascot msg="Can't find that recipe." /><Link to="/my-recipes" className="mt-4 block text-center font-bold text-primary">← My Recipes</Link></div>;

  if (cook !== null) {
    const s = r.steps[cook];
    return (
      <div className="flex min-h-screen flex-col gap-4 px-5 pb-32 pt-6">
        <div className="flex items-center justify-between">
          <button onClick={() => setCook(null)} className="btn-pill bg-muted !px-3 !py-1.5 text-sm">✕ Exit</button>
          <span className="font-display font-bold">Step {Math.min(cook + 1, r.steps.length)} / {r.steps.length}</span>
        </div>
        {s ? (<>
          {s.photo && <img src={s.photo} alt="" className="max-h-80 w-full rounded-3xl object-cover" />}
          <Bullets items={s.text.split("\n")} className="font-display text-2xl font-bold leading-snug" />
          <div className="mt-auto flex gap-3">
            <button disabled={cook === 0} onClick={() => setCook(cook - 1)} className="btn-pill flex-1 bg-muted !py-4">← Back</button>
            <button onClick={() => setCook(cook + 1)} className="btn-pill btn-primary flex-1 !py-4">{cook + 1 === r.steps.length ? "Finish 🎉" : "Next →"}</button>
          </div>
        </>) : (
          <div className="space-y-4 pt-10 text-center">
            <Mascot msg={`Nice! You made ${r.name}! 🎉`} />
            <button onClick={() => setCook(null)} className="btn-pill btn-primary w-full !py-4">Back to recipe</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-10">
      <div className="relative">
        {r.photo ? <img src={r.photo} alt={r.name} className="aspect-[4/3] w-full object-cover" /> : <div className="flex aspect-[4/3] items-center justify-center bg-muted text-7xl">🍳</div>}
        <Link to="/my-recipes" className="btn-pill absolute left-4 top-4 bg-card !px-3 !py-1.5 text-sm">← Back</Link>
      </div>
      <div className="space-y-2 px-5">
        <h1 className="text-3xl font-bold">{r.name}</h1>
        {r.notes && <p className="text-muted-foreground">{r.notes}</p>}
        <p className="text-sm font-bold">🍽️ {r.servings} servings · ⏱️ {r.minutes} min</p>
        <button onClick={() => setCook(0)} className="btn-pill btn-primary w-full !py-4 text-lg">👩‍🍳 Start Cook Mode</button>
      </div>
      {r.ingredients.length > 0 && (
        <section className="card-bubbly mx-5 p-4">
          <h2 className="mb-2 text-xl font-bold">🧺 Ingredients</h2>
          <Bullets items={r.ingredients} className="text-sm" />
        </section>
      )}
      <section className="space-y-3 px-5">
        <h2 className="text-xl font-bold">Steps</h2>
        {r.steps.map((s, i) => (
          <div key={i} className="card-bubbly space-y-2 p-4">
            <p className="font-display font-bold">Step {i + 1}</p>
            {s.photo && <img src={s.photo} alt="" className="w-full rounded-2xl object-cover" />}
            <Bullets items={s.text.split("\n")} className="text-sm" />
          </div>
        ))}
      </section>
      <div className="flex gap-3 px-5">
        <Link to="/my-recipes/new" search={{ edit: r.id }} className="btn-pill flex-1 bg-mint !py-3">✏️ Edit</Link>
        <button onClick={async () => { if (confirm(`Delete "${r.name}"?`)) { await deleteMy(r.id); nav({ to: "/my-recipes" }); } }} className="btn-pill flex-1 bg-muted !py-3">🗑️ Delete</button>
      </div>
    </div>
  );
}
