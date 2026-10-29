import { Link, useRouterState } from "@tanstack/react-router";

const items = [
  { to: "/", label: "Home", icon: "🏠" },
  { to: "/recipes", label: "Recipes", icon: "📖" },
  { to: "/learn", label: "Learn", icon: "🎓" },
  { to: "/tracker", label: "Tracker", icon: "🥗" },
  { to: "/profile", label: "Profile", icon: "🧑‍🍳" },
] as const;

export function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (path.startsWith("/cook")) return null;
  return (
    <nav className="glass-bar fixed inset-x-0 bottom-0 z-40 border-t pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-lg justify-around px-2 py-2">
        {items.map((it) => {
          const active = it.to === "/" ? path === "/" : path.startsWith(it.to);
          return (
            <Link key={it.to} to={it.to} className={`btn-pill flex-col !gap-0 !px-3 !py-1.5 text-xs ${active ? "bg-peach text-ink" : "text-muted-foreground"}`}>
              <span className="text-xl">{it.icon}</span>
              {it.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
