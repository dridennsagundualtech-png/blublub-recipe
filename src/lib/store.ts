import { useSyncExternalStore } from "react";

export interface LogEntry { id: string; recipeId: string; date: string; kcal: number }
export interface State {
  favorites: string[];
  completed: Record<string, { rating: number; note: string; at: string }>;
  target: number;
  log: LogEntry[];
  shopping: string[];
}
const KEY = "lutolab-v1";
const initial: State = { favorites: [], completed: {}, target: 1600, log: [], shopping: [] };
let state: State = initial;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try { const raw = localStorage.getItem(KEY); if (raw) state = { ...initial, ...JSON.parse(raw) }; } catch { /* ignore */ }
}
export function update(fn: (s: State) => State) {
  load();
  state = fn(state);
  localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach((l) => l());
}
export function useStore(): State {
  return useSyncExternalStore(
    (cb) => { load(); listeners.add(cb); cb(); return () => listeners.delete(cb); },
    () => { load(); return state; },
    () => initial,
  );
}
export const today = () => new Date().toISOString().slice(0, 10);

export const toggleFav = (id: string) => update((s) => ({ ...s, favorites: s.favorites.includes(id) ? s.favorites.filter((x) => x !== id) : [...s.favorites, id] }));
export const toggleShop = (id: string) => update((s) => ({ ...s, shopping: s.shopping.includes(id) ? s.shopping.filter((x) => x !== id) : [...s.shopping, id] }));
export const logEaten = (recipeId: string, kcal: number) => update((s) => ({ ...s, log: [...s.log, { id: crypto.randomUUID(), recipeId, date: today(), kcal }] }));

/** Unlock rule: Beginner always; Intermediate after 2 completed; Advanced after 5 completed. */
export function isUnlocked(difficulty: string, completedCount: number) {
  if (difficulty === "Intermediate") return completedCount >= 2;
  if (difficulty === "Advanced") return completedCount >= 5;
  return true;
}
export function scaleQty(qty: number, from: number, to: number) {
  return Math.round(((qty * to) / from) * 100) / 100;
}
