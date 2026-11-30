import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BookOpen, ChefHat, GraduationCap, Home, Salad } from "lucide-react";

const items = [
  { to: "/", label: "Today", Icon: Home },
  { to: "/recipes", label: "Recipes", Icon: BookOpen },
  { to: "/learn", label: "Learn", Icon: GraduationCap },
  { to: "/tracker", label: "Tracker", Icon: Salad },
  { to: "/profile", label: "Kitchen", Icon: ChefHat },
] as const;

export function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  // The static SPA shell is prerendered at "/"; render the nav only on the client so
  // hydration can't keep the shell's "/" state on whatever page actually loaded.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted || path.startsWith("/cook")) return null;
  return (
    <nav aria-label="Main" className="glass-bar fixed inset-x-0 bottom-0 z-40 border-t pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto grid max-w-lg grid-cols-5 px-2 pt-1.5 pb-1">
        {items.map(({ to, label, Icon }) => {
          const active = to === "/" ? path === "/" : path.startsWith(to) || (to === "/recipes" && path.startsWith("/my-recipes"));
          return (
            <Link key={to} to={to} activeOptions={{ exact: to === "/" }}
              className={`group flex flex-col items-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition-colors ${active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className={`grid h-7 w-12 place-items-center rounded-full transition-colors ${active ? "bg-accent text-accent-foreground" : "group-active:bg-muted"}`}>
                <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.25 : 1.75} />
              </span>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
