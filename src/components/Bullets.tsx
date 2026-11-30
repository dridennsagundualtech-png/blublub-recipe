export function Bullets({ items, className = "" }: { items: string[]; className?: string }) {
  const list = items.map((x) => x.trim().replace(/^[-•*]\s*/, "")).filter(Boolean);
  if (!list.length) return null;
  return (
    <ul className={`space-y-2 ${className}`}>
      {list.map((x, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[0.6em] h-1 w-3 shrink-0 rounded-full bg-primary/70" />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}
