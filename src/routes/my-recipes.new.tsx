import { Bullets } from "@/components/Bullets";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUp, Camera, Plus, Trash2, X } from "lucide-react";
import { compressImage, getMy, saveMy, type MyStep } from "@/lib/myRecipes";

export const Route = createFileRoute("/my-recipes/new")({
  validateSearch: (s: Record<string, unknown>): { edit?: string | undefined } => (s["edit"] ? { edit: String(s["edit"]) } : {}),
  head: () => ({
    meta: [
      { title: "Write a Recipe | Luto Lab" },
      { name: "description", content: "Create your own recipe with steps and photos." },
      { property: "og:title", content: "Write a Recipe | Luto Lab" },
      { property: "og:description", content: "Create your own recipe with steps and photos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Editor,
});

const field = "field";

function PhotoPick({ value, onChange, label }: { value?: string | undefined; onChange: (v: string | undefined) => void; label: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);
  return (
    <div className="space-y-2">
      {value && (
        <div className="relative">
          <img src={value} alt="" className="max-h-56 w-full rounded-xl object-cover" />
          <button type="button" onClick={() => onChange(undefined)} aria-label="Remove photo" className="btn-icon glass-bar absolute right-2 top-2 !h-8 !w-8"><X className="h-4 w-4" /></button>
        </div>
      )}
      <label className="btn btn-quiet cursor-pointer !px-3 !py-2 text-sm">
        <Camera className="h-4 w-4" /> {busy ? "Adding…" : value ? "Change photo" : label}
        <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
          const f = e.target.files?.[0]; if (!f) return;
          setBusy(true);
          setErr(false);
          try { onChange(await compressImage(f)); } catch { setErr(true); }
          setBusy(false); e.target.value = "";
        }} />
      </label>
      {err && <p role="alert" className="text-xs text-destructive">Couldn't read that picture. Try a JPG or PNG.</p>}
    </div>
  );
}

function Editor() {
  const { edit } = Route.useSearch();
  const nav = useNavigate();
  const [id] = useState(() => edit ?? crypto.randomUUID());
  const [createdAt, setCreatedAt] = useState(() => new Date().toISOString());
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [servings, setServings] = useState(2);
  const [minutes, setMinutes] = useState(30);
  const [photo, setPhoto] = useState<string | undefined>();
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState<MyStep[]>([{ text: "" }]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!edit) return;
    getMy(edit).then((r) => {
      if (!r) return;
      setName(r.name); setNotes(r.notes); setServings(r.servings); setMinutes(r.minutes);
      setPhoto(r.photo); setIngredients(r.ingredients.join("\n")); setSteps(r.steps.length ? r.steps : [{ text: "" }]); setCreatedAt(r.createdAt);
    });
  }, [edit]);

  const setStep = (i: number, s: Partial<MyStep>) => setSteps((a) => a.map((x, j) => (j === i ? { ...x, ...s } : x)));
  const move = (i: number, d: number) => setSteps((a) => { const b = [...a]; const j = i + d; if (j < 0 || j >= b.length) return a; [b[i], b[j]] = [b[j]!, b[i]!]; return b; });

  const save = async () => {
    setError("");
    if (!name.trim()) { setError("Give your recipe a name first."); return; }
    const clean = steps.filter((s) => s.text.trim() || s.photo);
    if (!clean.length) { setError("Add at least one step."); return; }
    setSaving(true);
    try {
      await saveMy({ id, name: name.trim(), notes: notes.trim(), servings, minutes, photo, createdAt,
        ingredients: ingredients.split("\n").map((x) => x.trim()).filter(Boolean), steps: clean });
      nav({ to: "/my-recipes/$id", params: { id } });
    } catch { setError("Couldn't save. Your phone may be out of space."); setSaving(false); }
  };

  return (
    <div className="space-y-9 px-5 pb-10 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <header>
        <button onClick={() => history.back()} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Cancel</button>
        <h1 className="mt-4 text-[2.125rem] leading-none">{edit ? "Edit recipe" : "New recipe"}</h1>
      </header>

      <section className="space-y-3">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Recipe name, e.g. Lola's adobo" aria-label="Recipe name" className={`${field} font-display !text-xl`} />
        <PhotoPick value={photo} onChange={setPhoto} label="Add dish photo" />
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="A short note about this dish (optional)" className={field} />
        <div className="grid grid-cols-2 gap-3">
          <label className="text-xs font-medium text-muted-foreground">Servings
            <input type="number" min={1} value={servings} onChange={(e) => setServings(Math.max(1, +e.target.value || 1))} className={`${field} mt-1`} /></label>
          <label className="text-xs font-medium text-muted-foreground">Total minutes
            <input type="number" min={0} value={minutes} onChange={(e) => setMinutes(Math.max(0, +e.target.value || 0))} className={`${field} mt-1`} /></label>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl">Ingredients</h2>
        <textarea value={ingredients} onChange={(e) => setIngredients(e.target.value)} rows={5} placeholder={"One per line, e.g.\n1 kg chicken\n½ cup soy sauce"} className={field} />
        <Bullets items={ingredients.split("\n")} className="rounded-lg bg-muted/60 p-3 text-sm" />
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl">Method</h2>
        {steps.map((s, i) => (
          <div key={i} className="surface space-y-3 p-4">
            <div className="flex items-center justify-between">
              <span className="eyebrow">Step {i + 1}</span>
              <div className="flex gap-1">
                <button type="button" onClick={() => move(i, -1)} className="btn-icon !h-8 !w-8 text-muted-foreground hover:bg-muted" aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
                <button type="button" onClick={() => move(i, 1)} className="btn-icon !h-8 !w-8 text-muted-foreground hover:bg-muted" aria-label="Move down"><ArrowDown className="h-4 w-4" /></button>
                {steps.length > 1 && <button type="button" onClick={() => setSteps((a) => a.filter((_, j) => j !== i))} className="btn-icon !h-8 !w-8 text-muted-foreground hover:bg-muted" aria-label="Delete step"><Trash2 className="h-4 w-4" /></button>}
              </div>
            </div>
            <textarea value={s.text} onChange={(e) => setStep(i, { text: e.target.value })} rows={3} placeholder={"What to do, one action per line, e.g.\nHeat the oil\nAdd garlic"} className={field} />
            {s.text.includes("\n") && <Bullets items={s.text.split("\n")} className="rounded-lg bg-muted/60 p-3 text-sm" />}
            <PhotoPick value={s.photo} onChange={(v) => setStep(i, { photo: v })} label="Add step photo" />
          </div>
        ))}
        <button type="button" onClick={() => setSteps((a) => [...a, { text: "" }])} className="btn w-full border border-dashed text-muted-foreground hover:text-foreground"><Plus className="h-4 w-4" /> Add step</button>
      </section>

      <div className="space-y-2">
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <button onClick={save} disabled={saving} className="btn btn-primary w-full !py-4">{saving ? "Saving…" : "Save recipe"}</button>
      </div>
    </div>
  );
}
