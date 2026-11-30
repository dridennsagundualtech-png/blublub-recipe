import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Plus, UtensilsCrossed } from "lucide-react";
import { useMyRecipes } from "@/lib/myRecipes";
import { Mascot } from "@/components/Mascot";

export const Route = createFileRoute("/my-recipes/")({
  head: () => ({
    meta: [
      { title: "My Recipes | Luto Lab" },
      { name: "description", content: "Your own recipes with your steps and photos." },
      { property: "og:title", content: "My Recipes | Luto Lab" },
      { property: "og:description", content: "Write and save your own recipes with photos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MyList,
});

function MyList() {
  const list = useMyRecipes();
  return (
    <div className="space-y-6 px-5 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <Link to="/recipes" search={{ cat: undefined }} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Recipes</Link>
      <header className="flex items-end justify-between">
        <div>
          <p className="eyebrow">Written by you</p>
          <h1 className="mt-1 text-[2.125rem] leading-none">My recipes</h1>
        </div>
        <Link to="/my-recipes/new" search={{ edit: undefined }} className="btn btn-primary !px-3.5 !py-2 text-sm"><Plus className="h-4 w-4" /> New</Link>
      </header>
      {list === null ? (
        <div className="grid grid-cols-2 gap-3">{[0, 1].map((i) => <div key={i} className="aspect-[4/5] animate-pulse rounded-xl bg-muted" />)}</div>
      ) : list.length === 0 ? (
        <Mascot msg="Your family recipes live here, with your own steps and photos.">
          <Link to="/my-recipes/new" search={{ edit: undefined }} className="btn btn-quiet !py-2 text-sm"><Plus className="h-4 w-4" /> Write your first</Link>
        </Mascot>
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-6">
          {list.map((r) => (
            <Link key={r.id} to="/my-recipes/$id" params={{ id: r.id }} className="group block">
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-muted">
                {r.photo ? <img src={r.photo} alt={r.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  : <div className="grid h-full place-items-center text-muted-foreground"><UtensilsCrossed className="h-8 w-8" strokeWidth={1.25} /></div>}
              </div>
              <h3 className="mt-2.5 text-[1.0625rem] leading-snug">{r.name}</h3>
              <p className="num mt-0.5 text-xs text-muted-foreground">{r.steps.length} steps · {r.minutes} min</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
