// Kitchen unit conversion. Volume <-> weight uses grams per 1 cup for each ingredient.
export const INGREDIENTS: Record<string, number> = {
  "Water / milk": 240,
  "All-purpose flour": 125,
  "Bread flour": 130,
  "White sugar": 200,
  "Brown sugar": 220,
  "Powdered sugar": 120,
  "Butter": 227,
  "Cooking oil": 218,
  "Cocoa powder": 85,
  "Uncooked rice": 185,
  "Rolled oats": 90,
  "Honey / condensed milk": 340,
  "Grated cheese": 100,
  "Salt": 288,
  "Cornstarch": 128,
  "Breadcrumbs": 108,
  "Peanut butter": 258,
  "Coconut milk": 240,
  "Cooked rice": 158,
  "Brown sugar (packed)": 220,
  "Egg (1 large, ~50 g)": 0,
};

const VOLUME_ML: Record<string, number> = { cup: 240, tbsp: 15, tsp: 5, ml: 1, l: 1000 };
const WEIGHT_G: Record<string, number> = { g: 1, kg: 1000, oz: 28.35, lb: 453.6 };
export const UNITS = [...Object.keys(VOLUME_ML), ...Object.keys(WEIGHT_G)];

export function convert(amount: number, from: string, to: string, ingredient: string): number {
  const gPerCup = INGREDIENTS[ingredient] ?? 240;
  const gPerMl = gPerCup / 240;
  const vf = VOLUME_ML[from], vt = VOLUME_ML[to];
  const grams = vf !== undefined ? amount * vf * gPerMl : amount * (WEIGHT_G[from] ?? 1);
  const out = vt !== undefined ? grams / gPerMl / vt : grams / (WEIGHT_G[to] ?? 1);
  return Math.round(out * 100) / 100;
}
