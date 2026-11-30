import { createFileRoute } from "@tanstack/react-router";
import { basics } from "@/data/basics";
import { Converter } from "@/components/Converter";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: "Kitchen Basics | Luto Lab" },
      { name: "description", content: "Short lessons on knife cuts, measuring flour, kneading, proofing, doneness and sautéing." },
      { property: "og:title", content: "Kitchen Basics | Luto Lab" },
      { property: "og:description", content: "Learn the foundations of cooking and baking." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Learn,
});

function Learn() {
  return (
    <div className="space-y-10 px-5 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <header>
        <p className="eyebrow num">{basics.length} short lessons</p>
        <h1 className="mt-1 text-[2.125rem] leading-[1.05]">Kitchen basics</h1>
        <p className="mt-2 max-w-[36ch] text-muted-foreground">Learn these once and every recipe gets easier.</p>
        <nav aria-label="Lessons" className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none]">
          {basics.map((b) => <a key={b.id} href={`#${b.id}`} className="chip hover:text-foreground">{b.title}</a>)}
        </nav>
      </header>

      <Converter />

      <div className="space-y-12">
        {basics.map((b, idx) => (
          <article id={b.id} key={b.id} className="scroll-mt-6">
            <div className="flex gap-4">
              <span className="num font-display text-4xl leading-none text-primary/80 italic">{String(idx + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="text-2xl leading-tight">{b.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{b.summary}</p>
              </div>
            </div>
            <ol className="mt-4 space-y-3 border-l pl-5 ml-4">
              {b.points.map((p, n) => (
                <li key={n} className="relative text-[0.9375rem] leading-relaxed">
                  <span className="absolute -left-[1.6rem] top-[0.55em] h-2 w-2 rounded-full border-2 border-background bg-primary" />
                  {p}
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </div>
  );
}
