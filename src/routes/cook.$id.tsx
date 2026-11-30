import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { getRecipe, stepImage } from "@/data/recipes";
import { getBasic } from "@/data/basics";
import { update } from "@/lib/store";
import { Mascot } from "@/components/Mascot";
import { cookingGuides, remainingSeconds, resolveAction } from "@/data/cooking-guides";
import { scaleQty } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, ArrowRight, Check, Clock, Lightbulb, List, Pause, Play, RotateCcw, Star, X } from "lucide-react";

export const Route = createFileRoute("/cook/$id")({
  validateSearch: (search: Record<string, unknown>) => ({
    servings: Number.isFinite(Number(search["servings"])) && Number(search["servings"]) > 0 ? Number(search["servings"]) : undefined,
    metric: search["metric"] === true || search["metric"] === "true",
  }),
  loader: ({ params }) => { const r = getRecipe(params.id); if (!r) throw notFound(); return { name: r.name }; },
  head: ({ loaderData }) => ({
    meta: [
      { title: `Cook Mode: ${loaderData?.name ?? "Recipe"} | Luto Lab` },
      { name: "description", content: "Guided step-by-step Cook Mode." },
      { property: "og:title", content: `Cook ${loaderData?.name ?? "a recipe"} | Luto Lab` },
      { property: "og:description", content: "Follow action checklists with ingredient quantities and clearly timed cooking steps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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

interface TimerState { deadline?: number; paused?: number; done?: boolean }
const fmt = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;

function Confetti() {
  const colors = ["bg-primary", "bg-foreground", "bg-primary/50", "bg-muted-foreground"];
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
  const r = getRecipe(id);
  if (!r) throw notFound();
  return <CookRecipe key={id} recipe={r} />;
}

function CookRecipe({ recipe: r }: { recipe: NonNullable<ReturnType<typeof getRecipe>> }) {
  const search = Route.useSearch();
  const servings = search.servings ?? r.servings;
  const [metric, setMetric] = useState(search.metric);
  const [showIngredients, setShowIngredients] = useState(false);
  const [checks, setChecks] = useState<Record<number, number[]>>({});
  const [timers, setTimers] = useState<Record<number, TimerState>>({});
  const [now, setNow] = useState(0);
  const nav = useNavigate();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [rating, setRating] = useState(5);
  const [note, setNote] = useState("");
  const touch = useRef(0);
  const finished = i >= r.steps.length;

  useEffect(() => {
    const interval = setInterval(() => {
      const time = Date.now();
      setNow(time);
      const expired = Object.entries(timers).filter(([, timer]) => timer.deadline !== undefined && timer.deadline <= time);
      if (expired.length) {
        beep(); navigator.vibrate?.([300, 100, 300]);
        setTimers((current) => {
          const next = { ...current };
          for (const [key] of expired) next[Number(key)] = { done: true };
          return next;
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [timers]);

  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    navigator.wakeLock?.request("screen").then((l) => (lock = l)).catch(() => {});
    return () => { lock?.release(); };
  }, []);

  const go = (d: number) => { setDir(d); setI((x) => Math.max(0, Math.min(r.steps.length, x + d))); };

  if (finished) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-5 px-6 text-center">
        <Confetti />
        <Mascot size={96} className="!border-0 !p-0" />
        <p className="eyebrow">Finished</p>
        <h1 className="-mt-2 text-4xl">{r.name}, made.</h1>
        <p className="text-muted-foreground">How did it turn out?</p>
        <div role="radiogroup" aria-label="Rating" className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <button key={n} role="radio" aria-checked={n === rating} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setRating(n)} className="btn-icon"><Star className={`h-7 w-7 ${n <= rating ? "fill-primary text-primary" : "text-muted-foreground"}`} strokeWidth={1.5} /></button>)}</div>
        <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Notes for next time, e.g. less salt" className="field" rows={3} />
        <button onClick={() => { update((s) => ({ ...s, completed: { ...s.completed, [r.id]: { rating, note, at: new Date().toISOString() } } })); nav({ to: "/recipes/$id", params: { id: r.id } }); }}
          className="btn btn-primary w-full !py-4">Save and finish</button>
      </div>
    );
  }

  const step = r.steps[i];
  if (!step) return null;
  const guide = cookingGuides[r.id]?.[i];
  const actions = guide?.actions ?? [step.text];
  const checked = checks[i] ?? [];
  const timer = timers[i];
  const left = timer?.deadline !== undefined ? remainingSeconds(timer.deadline, now) : timer?.paused;
  const startTimer = () => {
    const time = Date.now();
    setNow(time);
    setTimers((current) => ({ ...current, [i]: { deadline: time + (timer?.paused ?? (step.timerMin ?? 0) * 60) * 1000 } }));
  };
  const basic = step.basic ? getBasic(step.basic) : undefined;

  return (
    <div className="flex min-h-dvh flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))]"
      onTouchStart={(e) => (touch.current = e.touches[0]?.clientX ?? 0)}
      onTouchEnd={(e) => { if ((e.target as HTMLElement).closest("button, input, label")) return; const dx = (e.changedTouches[0]?.clientX ?? 0) - touch.current; if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1); }}>
      <div className="flex items-center gap-3">
        <Link to="/recipes/$id" params={{ id: r.id }} aria-label="Exit cook mode" className="btn-icon bg-muted"><X className="h-5 w-5" /></Link>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${((i + 1) / r.steps.length) * 100}%` }} />
        </div>
        <span className="num text-sm text-muted-foreground">{i + 1}/{r.steps.length}</span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-auto text-sm text-muted-foreground"><span className="font-medium text-foreground">{r.name}</span> · {servings} servings</span>
        <Button variant="outline" onClick={() => setShowIngredients(!showIngredients)} aria-expanded={showIngredients}><List /> Ingredients</Button>
        <Button variant="secondary" onClick={() => setMetric(!metric)}>{metric ? "Grams" : "Cups"}</Button>
      </div>
      {showIngredients && <section className="mt-3 border-y py-3">
        <h2 className="mb-2 font-bold">All ingredients · {servings} servings</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm">{r.ingredients.map((ingredient) => <li key={ingredient.name}>
          <b>{scaleQty(metric ? ingredient.metric : ingredient.qty, r.servings, servings)} {metric ? ingredient.metricUnit : ingredient.unit}</b> {ingredient.name}
        </li>)}</ul>
      </section>}
      {Object.entries(timers).filter(([key, state]) => Number(key) !== i && (state.deadline !== undefined || state.done)).map(([key, state]) => <Button key={key} variant="secondary" className="mt-3 h-auto whitespace-normal py-3" onClick={() => { setDir(-1); setI(Number(key)); }}>
        <Clock /> Step {Number(key) + 1}: {state.done ? "Time’s up — check your food" : fmt(remainingSeconds(state.deadline ?? now, now))}
      </Button>)}
      <div key={i} className="animate-slide flex flex-1 flex-col gap-5 pt-6" style={{ ["--dir" as string]: `${dir * 40}px` }}>
        {stepImage(r.id, i) ? (
          <img src={stepImage(r.id, i)} alt={step.text} className="aspect-[4/3] w-full rounded-2xl object-cover" />
        ) : (
          <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-tint text-[6rem]">{step.emoji}</div>
        )}
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-[1.75rem] leading-tight">{guide?.title ?? step.text}</h1>
          <span className="shrink-0 text-sm text-muted-foreground">{checked.length}/{actions.length} done</span>
        </div>
        <ol className="space-y-4">{actions.map((action, index) => <li key={index} className="flex items-start gap-3">
          <Checkbox id={`action-${i}-${index}`} className="mt-1 h-6 w-6" checked={checked.includes(index)} onCheckedChange={(value) => setChecks((current) => ({ ...current, [i]: value === true ? [...checked.filter((n) => n !== index), index] : checked.filter((n) => n !== index) }))} />
          <label htmlFor={`action-${i}-${index}`} className={`min-w-0 flex-1 cursor-pointer text-lg leading-relaxed ${checked.includes(index) ? "text-muted-foreground line-through" : ""}`}>
            <span className="num mr-1 font-medium text-primary">{index + 1}.</span> {resolveAction(action, r, servings, metric)}
          </label>
          {guide?.timerAfter === index && <Clock className="mt-1.5 h-5 w-5 shrink-0 text-primary" aria-label="Timed activity begins here" />}
        </li>)}</ol>
        <div className="flex gap-3 rounded-xl bg-tint p-4 text-[0.9375rem]"><Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent-foreground" /><p><span className="font-medium">Why this matters.</span> {step.tip}</p></div>
        {basic && <Link to="/learn" hash={basic.id} className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4">How to: {basic.title} <ArrowRight className="h-3.5 w-3.5" /></Link>}
        {step.timerMin && <section className="space-y-3 border-y py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold"><Clock className="h-5 w-5" /> {step.timerMin}-minute {guide?.title.toLowerCase().includes("marinat") ? "marinating" : "step"} timer</h2>
          <p className="text-sm"><b>Start timing:</b> {guide?.timerStart ?? "After preparation, when the timed activity begins."}</p>
          {guide?.timerAfter !== undefined && !checked.includes(guide.timerAfter) && !timer && <p className="text-sm text-muted-foreground">Complete action {guide.timerAfter + 1} before starting.</p>}
          {timer?.done ? <div className="space-y-2"><p role="status" className="font-medium text-primary">Time’s up. Check the food before moving on.</p><Button variant="secondary" onClick={() => setTimers((current) => ({ ...current, [i]: {} }))}><RotateCcw /> Reset timer</Button></div> : left !== undefined ? <div className="flex flex-wrap items-center gap-3">
            <span role="timer" className="num font-display text-4xl">{fmt(left)}</span>
            {timer?.deadline !== undefined ? <Button variant="secondary" onClick={() => setTimers((current) => ({ ...current, [i]: { paused: remainingSeconds(timer.deadline ?? Date.now(), Date.now()) } }))}><Pause /> Pause</Button> : <Button onClick={startTimer}><Play /> Resume</Button>}
            <Button variant="outline" aria-label="Reset timer" title="Reset timer" size="icon" onClick={() => setTimers((current) => ({ ...current, [i]: {} }))}><RotateCcw /></Button>
          </div> : <Button className="h-auto w-full whitespace-normal py-4 text-lg" onClick={startTimer}><Play /> Start {step.timerMin}-min timer</Button>}
          <p className="text-xs text-muted-foreground">Time is a guide—not a doneness check.</p>
        </section>}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button variant="secondary" disabled={i === 0} onClick={() => go(-1)} className="h-auto rounded-[var(--radius-md)] !py-4 text-base disabled:opacity-40"><ArrowLeft /> Back</Button>
        <Button onClick={() => go(1)} className="h-auto rounded-[var(--radius-md)] !py-4 text-base">{i === r.steps.length - 1 ? "Finish" : checked.length === actions.length ? <><Check /> Next</> : <>Next <ArrowRight /></>}</Button>
      </div>
    </div>
  );
}
