export function Bullets({ items, className = "" }: { items: string[]; className?: string }) {
  const list = items.map((x) => x.trim().replace(/^[-•*]\s*/, "")).filter(Boolean);
  if (!list.length) return null;
  return (
    <ul className={`space-y-1.5 ${className}`}>
      {list.map((x, i) => (
        <li key={i} className="flex gap-2.5">
          <span className="mt-[0.45em] h-2 w-2 shrink-0 rounded-full bg-primary" />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}
