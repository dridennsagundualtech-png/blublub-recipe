import { createFileRoute, Link } from "@tanstack/react-router";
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
    <div className="space-y-4 px-5 pt-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Recipes ✍️</h1>
        <Link to="/my-recipes/new" search={{ edit: undefined }} className="btn-pill btn-primary !px-4 !py-2 text-sm">+ New</Link>
      </div>
      {list === null ? null : list.length === 0 ? (
        <Mascot className="pt-6" msg="No recipes yet! Tap “+ New” to write your first one." />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {list.map((r) => (
            <Link key={r.id} to="/my-recipes/$id" params={{ id: r.id }} className="card-bubbly block overflow-hidden">
              <div className="aspect-square bg-muted">
                {r.photo ? <img src={r.photo} alt={r.name} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-5xl">🍳</div>}
              </div>
              <div className="p-3">
                <p className="font-display font-bold leading-tight">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.steps.length} steps · {r.minutes} min</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
