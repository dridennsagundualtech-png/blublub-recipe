import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { categories, recipeImage, recipes } from "@/data/recipes";
import { RecipeCard } from "@/components/RecipeCard";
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

function greeting() {
  const h = new Date().getHours();
  return h < 11 ? "Magandang umaga" : h < 18 ? "Magandang hapon" : "Magandang gabi";
}

function Home() {
  const s = useStore();
  const eaten = s.log.filter((l) => l.date === today()).reduce((a, b) => a + b.kcal, 0);
  const pct = Math.min(100, (eaten / Math.max(1, s.target)) * 100);
  const [hero = recipes[0]!, ...picks] = ["chicken-adobo", "banana-bread", "sinigang-isda", "choco-crinkles", "pancit-canton"].map((id) => recipes.find((r) => r.id === id)!);
  return (
    <div className="space-y-10 px-5 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <header className="animate-rise flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{greeting()}</p>
          <h1 className="mt-1 text-[2.125rem] leading-[1.05]">What are we<br /><em className="text-primary">cooking</em> today?</h1>
        </div>
        <Link to="/tracker" aria-label={`Today: ${eaten} of ${s.target} kcal`} className="relative grid h-16 w-16 shrink-0 place-items-center">
          <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="2.5" className="stroke-muted" />
            {pct > 0 && <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="2.5" strokeLinecap="round" pathLength="100"
              strokeDasharray={`${pct} 100`} className={eaten > s.target ? "stroke-destructive" : "stroke-primary"} />}
          </svg>
          <span className="num text-center text-[11px] leading-tight"><b className="block text-sm">{eaten}</b>kcal</span>
        </Link>
      </header>

      <Link to="/recipes/$id" params={{ id: hero.id }} className="animate-rise group relative block overflow-hidden rounded-2xl lift" style={{ animationDelay: "60ms" }}>
        <img src={recipeImage(hero)} alt={hero.name} className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/75">Start here</p>
          <h2 className="mt-1 text-3xl text-white">{hero.name}</h2>
          <p className="mt-1 max-w-[32ch] text-sm text-white/80">{hero.blurb}</p>
          <p className="num mt-3 inline-flex items-center gap-1.5 text-xs text-white/80"><Clock className="h-3.5 w-3.5" /> {hero.prep + hero.cook} min · {hero.difficulty}</p>
        </div>
      </Link>

      <section>
        <SectionHead title="Browse by kind" to="/recipes" />
        <div className="-mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
          {categories.map((c) => (
            <Link key={c.id} to="/recipes" search={{ cat: c.id }} className="group relative w-36 shrink-0 snap-start overflow-hidden rounded-xl">
              <img src={c.image} alt="" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                <p className="font-display text-base leading-tight">{c.name}</p>
                <p className="text-[11px] text-white/75">{c.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <SectionHead title="Beginner friendly" to="/recipes" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-6">
          {picks.map((r, i) => <div key={r.id} className={i % 2 ? "translate-y-6" : ""}><RecipeCard r={r} /></div>)}
        </div>
      </section>

      <section className="pt-4">
        <Converter />
      </section>
    </div>
  );
}

function SectionHead({ title, to }: { title: string; to: "/recipes" }) {
  return (
    <div className="mb-4 flex items-baseline justify-between">
      <h2 className="text-xl">{title}</h2>
      <Link to={to} search={{ cat: undefined }} className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
        See all <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
