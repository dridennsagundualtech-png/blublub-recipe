import { describe, expect, it } from "vitest";
import { isUnlocked, scaleQty } from "./store";
import { isLight, recipes } from "@/data/recipes";

describe("rules", () => {
  it("Light badge only under 450 kcal", () => {
    expect(isLight({ kcal: 449 } as never)).toBe(true);
    expect(isLight({ kcal: 450 } as never)).toBe(false);
  });
  it("unlocks harder recipes by completions", () => {
    expect(isUnlocked("Intermediate", 1)).toBe(false);
    expect(isUnlocked("Intermediate", 2)).toBe(true);
    expect(isUnlocked("Advanced", 4)).toBe(false);
    expect(isUnlocked("Advanced", 5)).toBe(true);
  });
  it("scales servings", () => expect(scaleQty(2, 4, 8)).toBe(4));
  it("has at least 8 recipes per category", () => {
    for (const c of ["filipino", "baking", "light"]) expect(recipes.filter((r) => r.category === c).length).toBeGreaterThanOrEqual(8);
  });
});
