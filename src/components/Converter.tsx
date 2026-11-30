import { useState } from "react";
import { ArrowUpDown } from "lucide-react";
import { convert, INGREDIENTS, UNITS } from "@/lib/convert";

export function Converter() {
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("cup");
  const [to, setTo] = useState("g");
  const [ing, setIng] = useState("All-purpose flour");
  const n = parseFloat(amount);
  const result = Number.isFinite(n) ? convert(n, from, to, ing) : 0;
  const unit = "rounded-md bg-transparent px-2 py-1 text-sm font-medium text-muted-foreground outline-none focus-visible:bg-muted";

  return (
    <div className="surface p-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg">Measurement converter</h2>
        <select aria-label="Ingredient" value={ing} onChange={(e) => setIng(e.target.value)}
          className="min-w-0 max-w-[55%] truncate rounded-md bg-muted px-2 py-1 text-xs font-medium outline-none">
          {Object.keys(INGREDIENTS).map((k) => <option key={k}>{k}</option>)}
        </select>
      </div>
      <div className="relative mt-3 divide-y rounded-lg border">
        <div className="flex items-center gap-2 px-3 py-2.5">
          <input aria-label="Amount" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)}
            className="num min-w-0 flex-1 bg-transparent font-display text-2xl outline-none" />
          <select aria-label="From unit" value={from} onChange={(e) => setFrom(e.target.value)} className={unit}>
            {UNITS.map((u) => <option key={u}>{u}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 px-3 py-2.5">
          <output className="num min-w-0 flex-1 font-display text-2xl text-primary">{result}</output>
          <select aria-label="To unit" value={to} onChange={(e) => setTo(e.target.value)} className={unit}>
            {UNITS.map((u) => <option key={u}>{u}</option>)}
          </select>
        </div>
        <button aria-label="Swap units" onClick={() => { setFrom(to); setTo(from); }}
          className="btn-icon absolute right-1/2 top-1/2 !h-8 !w-8 -translate-y-1/2 translate-x-1/2 border bg-card">
          <ArrowUpDown className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="mt-2.5 text-xs text-muted-foreground">Cup-to-gram depends on the ingredient. Results are close estimates.</p>
    </div>
  );
}
