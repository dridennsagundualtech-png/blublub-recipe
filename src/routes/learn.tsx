import { createFileRoute } from "@tanstack/react-router";
import { basics } from "@/data/basics";
import { Mascot } from "@/components/Mascot";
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
    <div className="space-y-5 px-5 pt-6">
      <h1 className="text-3xl font-bold">Basics 🎓</h1>
      <Mascot size={72} msg="Master these and every recipe gets easier!" />
      <Converter />
      {basics.map((b, idx) => (
        <article id={b.id} key={b.id} className={`card-bubbly scroll-mt-6 p-5 ${["bg-peach", "bg-butter", "bg-mint"][idx % 3]}`}>
          <div className="flex items-center gap-3"><span className="text-4xl">{b.emoji}</span><div><h2 className="text-xl font-semibold">{b.title}</h2><p className="text-sm">{b.summary}</p></div></div>
          <ol className="mt-3 space-y-2">
            {b.points.map((p, n) => <li key={n} className="flex gap-2 rounded-2xl bg-card/70 p-3 text-sm"><b className="text-primary">{n + 1}.</b>{p}</li>)}
          </ol>
        </article>
      ))}
    </div>
  );
}
