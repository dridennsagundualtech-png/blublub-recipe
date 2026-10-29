import { useEffect, useState } from "react";

// Your own recipes, saved on this device (IndexedDB holds photos far better than localStorage).
export interface MyStep { text: string; photo?: string | undefined }
export interface MyRecipe {
  id: string;
  name: string;
  notes: string;
  servings: number;
  minutes: number;
  photo?: string | undefined;
  ingredients: string[];
  steps: MyStep[];
  createdAt: string;
}

const DB = "lutolab-my", STORE = "recipes";
function db(): Promise<IDBDatabase> {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: "id" });
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const d = await db();
  return new Promise((res, rej) => {
    const q = fn(d.transaction(STORE, mode).objectStore(STORE));
    q.onsuccess = () => res(q.result);
    q.onerror = () => rej(q.error);
  });
}
const listeners = new Set<() => void>();
const ping = () => listeners.forEach((l) => l());

export const listMy = () => tx<MyRecipe[]>("readonly", (s) => s.getAll() as IDBRequest<MyRecipe[]>)
  .then((a) => a.sort((x, y) => y.createdAt.localeCompare(x.createdAt)));
export const getMy = (id: string) => tx<MyRecipe | undefined>("readonly", (s) => s.get(id) as IDBRequest<MyRecipe | undefined>);
export const saveMy = async (r: MyRecipe) => { await tx("readwrite", (s) => s.put(r)); ping(); };
export const deleteMy = async (id: string) => { await tx("readwrite", (s) => s.delete(id)); ping(); };

export function useMyRecipes() {
  const [list, setList] = useState<MyRecipe[] | null>(null);
  useEffect(() => {
    const load = () => { listMy().then(setList).catch(() => setList([])); };
    load(); listeners.add(load);
    return () => { listeners.delete(load); };
  }, []);
  return list;
}
export function useMyRecipe(id: string) {
  const [r, setR] = useState<MyRecipe | null | undefined>(undefined);
  useEffect(() => { getMy(id).then((x) => setR(x ?? null)).catch(() => setR(null)); }, [id]);
  return r;
}

/** Shrink a picked photo to a compact JPEG so many fit on the phone. */
export function compressImage(file: File, max = 1000): Promise<string> {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      res(c.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("bad image")); };
    img.src = url;
  });
}
