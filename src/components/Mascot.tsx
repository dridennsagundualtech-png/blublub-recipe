import mascot from "@/assets/mascot.png";

export function Mascot({ size = 96, msg, className = "" }: { size?: number; msg?: string; className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img src={mascot} alt="Chef Pan, the Luto Lab mascot" width={size} height={size} className="animate-float" />
      {msg && <div className="card-bubbly px-4 py-3 text-sm font-semibold">{msg}</div>}
    </div>
  );
}
