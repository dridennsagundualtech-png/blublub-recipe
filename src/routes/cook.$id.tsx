import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { getRecipe, stepImage } from "@/data/recipes";
import { getBasic } from "@/data/basics";
import { update } from "@/lib/store";
import { Mascot } from "@/components/Mascot";

export const Route = createFileRoute("/cook/$id")({
  loader: ({ params }) => { const r = getRecipe(params.id); if (!r) throw notFound(); return { name: r.name }; },
  head: ({ loaderData }) => ({
    meta: [
      { title: `Cook Mode: ${loaderData?.name ?? "Recipe"} | Luto Lab` },
      { name: "description", content: "Guided step-by-step Cook Mode." },
      { property: "og:title", content: `Cook Mode | Luto Lab` },
      { property: "og:description", content: "Guided step-by-step Cook Mode." },
    ],
  }),
  component: Cook,
});

function beep() {
  try {
    const ctx = new AudioContext();
    [0, 0.35, 0.7].forEach((t) => {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.3, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.3);
      o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.3);
    });
  } catch { /* ignore */ }
}

function Timer({ minutes }: { minutes: number }) {
  const [left, setLeft] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (left === null) return;
    if (left <= 0) { setDone(true); beep(); navigator.vibrate?.([300, 100, 300]); setLeft(null); return; }
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  const fmt = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
  if (done) return <button onClick={() => setDone(false)} className="btn-pill animate-wiggle w-full bg-butter !py-4 text-lg">⏰ Time's up! Tap to dismiss</button>;
  if (left !== null) return <button onClick={() => setLeft(null)} className="btn-pill w-full bg-mint !py-4 font-display text-2xl">⏳ {fmt(left)} <span className="text-sm">(tap to stop)</span></button>;
  return <button onClick={() => setLeft(minutes * 60)} className="btn-pill w-full bg-mint !py-4 text-lg">⏲️ Start {minutes}-min timer</button>;
}

function Confetti() {
  const colors = ["bg-peach", "bg-butter", "bg-mint", "bg-primary"];
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {Array.from({ length: 40 }).map((_, i) => (
        <span key={i} className={`animate-confetti absolute top-0 h-3 w-2 rounded-sm ${colors[i % 4]}`}
          style={{ left: `${(i * 37) % 100}%`, animationDuration: `${2 + (i % 5) * 0.4}s`, animationDelay: `${(i % 7) * 0.1}s` }} />
      ))}
    </div>
  );
}

function Cook() {
  const { id } = Route.useParams();
  const r = getRecipe(id)!;
  const nav = useNavigate();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [rating, setRating] = useState(5);
  const [note, setNote] = useState("");
  const touch = useRef(0);
  const finished = i >= r.steps.length;

  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    navigator.wakeLock?.request("screen").then((l) => (lock = l)).catch(() => {});
    return () => { lock?.release(); };
  }, []);

  const go = (d: number) => { setDir(d); setI((x) => Math.max(0, Math.min(r.steps.length, x + d))); };

  if (finished) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
        <Confetti />
        <Mascot size={150} />
        <h1 className="text-4xl font-bold">Done! 🎉</h1>
        <p className="text-muted-foreground">Amazing job, chef! You cooked {r.name}.</p>
        <div className="flex gap-1 text-4xl">{[1, 2, 3, 4, 5].map((n) => <button key={n} onClick={() => setRating(n)} className="btn-pill !p-1">{n <= rating ? "⭐" : "☆"}</button>)}</div>
        <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Personal notes (e.g. less salt next time)" className="card-bubbly w-full p-4 outline-none" rows={3} />
        <button onClick={() => { update((s) => ({ ...s, completed: { ...s.completed, [r.id]: { rating, note, at: new Date().toISOString() } } })); nav({ to: "/recipes/$id", params: { id: r.id } }); }}
          className="btn-pill btn-primary w-full !py-4 text-lg">Save & finish</button>
      </div>
    );
  }

  const step = r.steps[i]!;
  const used = r.ingredients.filter((ing) => step.text.toLowerCase().includes((ing.name.split(/[ ,(]/)[0] ?? "").toLowerCase()));
  const basic = step.basic ? getBasic(step.basic) : undefined;

  return (
    <div className="flex min-h-screen flex-col px-5 pb-6 pt-5"
      onTouchStart={(e) => (touch.current = e.touches[0]?.clientX ?? 0)}
      onTouchEnd={(e) => { const dx = (e.changedTouches[0]?.clientX ?? 0) - touch.current; if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1); }}>
      <div className="flex items-center gap-3">
        <Link to="/recipes/$id" params={{ id: r.id }} className="btn-pill bg-muted !p-2.5">✕</Link>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${((i + 1) / r.steps.length) * 100}%` }} />
        </div>
        <span className="text-sm font-bold">{i + 1}/{r.steps.length}</span>
      </div>
      <div key={i} className="animate-slide flex flex-1 flex-col gap-5 pt-6" style={{ ["--dir" as string]: `${dir * 40}px` }}>
        {stepImage(r.id, i) ? (
          <img src={stepImage(r.id, i)} alt={step.text} className="card-bubbly aspect-[4/3] w-full object-cover" />
        ) : (
          <div className="card-bubbly grid aspect-[4/3] place-items-center bg-peach text-[7rem]">{step.emoji}</div>
        )}
        <p className="font-display text-2xl font-semibold leading-snug">{step.text}</p>
        {used.length > 0 && (
          <div className="flex flex-wrap gap-2">{used.map((u) => <span key={u.name} className="rounded-full bg-butter px-3 py-1 text-sm font-bold">🥄 {u.name}</span>)}</div>
        )}
        <div className="card-bubbly bg-mint p-4 text-base"><b>💡 Why this matters:</b> {step.tip}</div>
        {basic && <Link to="/learn" hash={basic.id} className="text-sm font-bold text-primary underline">{basic.emoji} How to: {basic.title} →</Link>}
        {step.timerMin && <Timer key={i} minutes={step.timerMin} />}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button disabled={i === 0} onClick={() => go(-1)} className="btn-pill bg-muted !py-5 text-xl disabled:opacity-40">← Back</button>
        <button onClick={() => go(1)} className="btn-pill btn-primary !py-5 text-xl">{i === r.steps.length - 1 ? "Finish 🎉" : "Next →"}</button>
      </div>
    </div>
  );
}
