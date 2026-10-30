import { useState } from "react";
import { convert, INGREDIENTS, UNITS } from "@/lib/convert";

export function Converter() {
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("cup");
  const [to, setTo] = useState("g");
  const [ing, setIng] = useState("All-purpose flour");
  const n = parseFloat(amount);
  const result = Number.isFinite(n) ? convert(n, from, to, ing) : 0;
  const sel = "w-full rounded-2xl border bg-card px-3 py-2.5 font-bold";

  return (
    <div className="card-bubbly space-y-3 bg-butter p-4">
      <h2 className="font-display text-xl font-bold">⚖️ Measurement calculator</h2>
      <select aria-label="Ingredient" value={ing} onChange={(e) => setIng(e.target.value)} className={sel}>
        {Object.keys(INGREDIENTS).map((k) => <option key={k}>{k}</option>)}
      </select>
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <input aria-label="Amount" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} className={sel} />
        <select aria-label="From unit" value={from} onChange={(e) => setFrom(e.target.value)} className={sel}>
          {UNITS.map((u) => <option key={u}>{u}</option>)}
        </select>
      </div>
      <div className="flex items-center justify-center">
        <button onClick={() => { setFrom(to); setTo(from); }} className="btn-pill bg-card !px-4 !py-1.5 text-sm">⇅ Swap</button>
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <div className="rounded-2xl bg-card px-3 py-2.5 font-display text-2xl font-bold">{result}</div>
        <select aria-label="To unit" value={to} onChange={(e) => setTo(e.target.value)} className={sel}>
          {UNITS.map((u) => <option key={u}>{u}</option>)}
        </select>
      </div>
      <p className="text-xs text-muted-foreground">Cups ↔ grams depends on the ingredient, so pick it first. Results are close estimates.</p>
    </div>
  );
}
