import { Link } from "@tanstack/react-router";
import { categoryImage, isLight, type Recipe } from "@/data/recipes";
import { isUnlocked, toggleFav, useStore } from "@/lib/store";
import { useState } from "react";

export function RecipeCard({ r }: { r: Recipe }) {
  const s = useStore();
  const fav = s.favorites.includes(r.id);
  const done = !!s.completed[r.id];
  const unlocked = isUnlocked(r.difficulty, Object.keys(s.completed).length);
  const [pop, setPop] = useState(false);
  return (
    <div className="card-bubbly relative overflow-hidden">
      <Link to="/recipes/$id" params={{ id: r.id }} className="block">
        <div className="relative h-28 overflow-hidden">
          <img src={categoryImage(r.category)} alt={r.name} loading="lazy" className="h-full w-full object-cover" />
          <span className="absolute bottom-2 left-2 grid h-11 w-11 place-items-center rounded-full bg-card text-2xl shadow">{r.emoji}</span>
          {!unlocked && <span className="absolute inset-0 grid place-items-center bg-background/70 text-sm font-bold">🔒 Cook more to unlock</span>}
        </div>
        <div className="p-3">
          <h3 className="text-base font-semibold leading-tight">{r.name}</h3>
          <div className="mt-1 flex flex-wrap gap-1 text-[11px] font-bold">
            <span className="rounded-full bg-butter px-2 py-0.5">{r.kcal} kcal</span>
            {isLight(r) && <span className="rounded-full bg-mint px-2 py-0.5">🌿 Light</span>}
            {done && <span className="rounded-full bg-peach px-2 py-0.5">✅ Cooked</span>}
          </div>
        </div>
      </Link>
      <button aria-label="Favorite" onClick={() => { toggleFav(r.id); setPop(true); setTimeout(() => setPop(false), 400); }}
        className={`absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-card text-lg shadow ${pop ? "animate-heart" : ""}`}>
        {fav ? "❤️" : "🤍"}
      </button>
    </div>
  );
}
