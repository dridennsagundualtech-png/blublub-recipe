import { useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";
const KEY = "lutolab-theme";

export function applyStoredTheme() {
  const t = (localStorage.getItem(KEY) as Theme | null) ?? "system";
  const el = document.documentElement;
  el.classList.remove("light", "dark");
  if (t !== "system") el.classList.add(t);
  return t;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("system");
  useEffect(() => setTheme(applyStoredTheme()), []);
  const pick = (t: Theme) => { localStorage.setItem(KEY, t); setTheme(applyStoredTheme()); };
  const opts: [Theme, string][] = [["light", "☀️ Light"], ["dark", "🌙 Dark"], ["system", "📱 Auto"]];
  return (
    <div className="card-bubbly flex gap-2 p-2">
      {opts.map(([t, l]) => (
        <button key={t} onClick={() => pick(t)} className={`btn-pill flex-1 !px-2 !py-2 text-sm ${theme === t ? "btn-primary" : "bg-muted"}`}>{l}</button>
      ))}
    </div>
  );
}
