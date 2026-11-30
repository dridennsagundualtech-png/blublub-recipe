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
  const opts: [Theme, string][] = [["system", "System"], ["light", "Light"], ["dark", "Dark"]];
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <span className="text-sm font-medium">Appearance</span>
      <div role="radiogroup" aria-label="Appearance" className="flex rounded-lg bg-muted p-0.5">
        {opts.map(([t, l]) => (
          <button key={t} role="radio" aria-checked={theme === t} onClick={() => pick(t)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${theme === t ? "bg-card text-foreground lift" : "text-muted-foreground"}`}>{l}</button>
        ))}
      </div>
    </div>
  );
}
