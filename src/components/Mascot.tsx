import mascot from "@/assets/mascot.png";
import type { ReactNode } from "react";

/** Empty-state block: small mascot, a plain message and an optional action. */
export function Mascot({ size = 72, msg, className = "", children }: { size?: number; msg?: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`flex flex-col items-center gap-3 rounded-2xl border border-dashed px-6 py-8 text-center ${className}`}>
      <img src={mascot} alt="" width={size} height={size} className="opacity-90" />
      {msg && <p className="max-w-[28ch] text-sm text-muted-foreground">{msg}</p>}
      {children}
    </div>
  );
}
