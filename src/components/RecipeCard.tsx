import { Link } from "@tanstack/react-router";
import { Check, Heart, Leaf } from "lucide-react";
import { recipeImage, isLight, type Recipe } from "@/data/recipes";
import { toggleFav, useStore } from "@/lib/store";
import { useState } from "react";

export function RecipeCard({ r, tall = false }: { r: Recipe; tall?: boolean }) {
  const s = useStore();
  const fav = s.favorites.includes(r.id);
  const done = !!s.completed[r.id];
  const [pop, setPop] = useState(false);
  return (
    <article className="group relative">
      <Link to="/recipes/$id" params={{ id: r.id }} className="block">
        <div className={`relative overflow-hidden rounded-xl bg-muted ${tall ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
          <img src={recipeImage(r)} alt={r.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          {done && (
            <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-md bg-background/85 px-1.5 py-0.5 text-[11px] font-medium backdrop-blur">
              <Check className="h-3 w-3" /> Cooked
            </span>
          )}
        </div>
        <h3 className="mt-2.5 text-[1.0625rem] leading-snug">{r.name}</h3>
        <p className="num mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
          {r.kcal} kcal · {r.prep + r.cook} min
          {isLight(r) && <><span aria-hidden>·</span><span className="inline-flex items-center gap-0.5 text-herb"><Leaf className="h-3 w-3" /> Light</span></>}
        </p>
      </Link>
      <button aria-label={fav ? `Remove ${r.name} from favorites` : `Save ${r.name}`} aria-pressed={fav}
        onClick={() => { toggleFav(r.id); setPop(true); setTimeout(() => setPop(false), 350); }}
        className={`btn-icon absolute right-2 top-2 !h-8 !w-8 bg-background/80 backdrop-blur ${pop ? "animate-heart" : ""}`}>
        <Heart className={`h-4 w-4 ${fav ? "fill-primary text-primary" : ""}`} />
      </button>
    </article>
  );
}
