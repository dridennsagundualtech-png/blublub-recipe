import { Bullets } from "@/components/Bullets";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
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

const field = "w-full rounded-2xl border bg-card px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring";

function PhotoPick({ value, onChange, label }: { value?: string | undefined; onChange: (v: string | undefined) => void; label: string }) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="space-y-2">
      {value && (
        <div className="relative">
          <img src={value} alt="" className="max-h-56 w-full rounded-2xl object-cover" />
          <button type="button" onClick={() => onChange(undefined)} className="btn-pill absolute right-2 top-2 bg-card !px-3 !py-1 text-xs">✕ Remove</button>
        </div>
      )}
      <label className="btn-pill inline-flex cursor-pointer bg-muted !px-4 !py-2 text-xs">
        📷 {busy ? "Adding…" : value ? "Change photo" : label}
        <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
          const f = e.target.files?.[0]; if (!f) return;
          setBusy(true);
          try { onChange(await compressImage(f)); } catch { alert("Couldn't read that picture."); }
          setBusy(false); e.target.value = "";
        }} />
      </label>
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
    if (!name.trim()) { alert("Give your recipe a name first."); return; }
    const clean = steps.filter((s) => s.text.trim() || s.photo);
    if (!clean.length) { alert("Add at least one step."); return; }
    setSaving(true);
    try {
      await saveMy({ id, name: name.trim(), notes: notes.trim(), servings, minutes, photo, createdAt,
        ingredients: ingredients.split("\n").map((x) => x.trim()).filter(Boolean), steps: clean });
      nav({ to: "/my-recipes/$id", params: { id } });
    } catch { alert("Couldn't save — your phone may be out of space."); setSaving(false); }
  };

  return (
    <div className="space-y-5 px-5 pb-10 pt-6">
      <h1 className="text-3xl font-bold">{edit ? "Edit recipe" : "New recipe"} ✍️</h1>

      <section className="card-bubbly space-y-3 p-4">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Recipe name (e.g. Lola's Adobo)" className={field} />
        <PhotoPick value={photo} onChange={setPhoto} label="Add dish photo" />
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="A short note about this dish (optional)" className={field} />
        <div className="grid grid-cols-2 gap-3">
          <label className="text-xs font-bold text-muted-foreground">Servings
            <input type="number" min={1} value={servings} onChange={(e) => setServings(Math.max(1, +e.target.value || 1))} className={`${field} mt-1`} /></label>
          <label className="text-xs font-bold text-muted-foreground">Total minutes
            <input type="number" min={0} value={minutes} onChange={(e) => setMinutes(Math.max(0, +e.target.value || 0))} className={`${field} mt-1`} /></label>
        </div>
      </section>

      <section className="card-bubbly space-y-2 p-4">
        <h2 className="text-xl font-bold">🧺 Ingredients</h2>
        <textarea value={ingredients} onChange={(e) => setIngredients(e.target.value)} rows={5} placeholder={"One per line, e.g.\n1 kg chicken\n½ cup soy sauce"} className={field} />
        <Bullets items={ingredients.split("\n")} className="rounded-2xl bg-muted/50 p-3 text-sm" />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">👩‍🍳 Steps</h2>
        {steps.map((s, i) => (
          <div key={i} className="card-bubbly space-y-2 p-4">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold">Step {i + 1}</span>
              <div className="flex gap-1">
                <button type="button" onClick={() => move(i, -1)} className="btn-pill bg-muted !px-2 !py-1 text-xs" aria-label="Move up">↑</button>
                <button type="button" onClick={() => move(i, 1)} className="btn-pill bg-muted !px-2 !py-1 text-xs" aria-label="Move down">↓</button>
                {steps.length > 1 && <button type="button" onClick={() => setSteps((a) => a.filter((_, j) => j !== i))} className="btn-pill bg-muted !px-2 !py-1 text-xs" aria-label="Delete step">🗑️</button>}
              </div>
            </div>
            <textarea value={s.text} onChange={(e) => setStep(i, { text: e.target.value })} rows={3} placeholder={"What to do, one action per line, e.g.\nHeat the oil\nAdd garlic"} className={field} />
            {s.text.includes("\n") && <Bullets items={s.text.split("\n")} className="rounded-2xl bg-muted/50 p-3 text-sm" />}
            <PhotoPick value={s.photo} onChange={(v) => setStep(i, { photo: v })} label="Add step photo" />
          </div>
        ))}
        <button type="button" onClick={() => setSteps((a) => [...a, { text: "" }])} className="btn-pill w-full bg-mint !py-3">+ Add step</button>
      </section>

      <button onClick={save} disabled={saving} className="btn-pill btn-primary w-full !py-4 text-lg">{saving ? "Saving…" : "💾 Save recipe"}</button>
    </div>
  );
}
