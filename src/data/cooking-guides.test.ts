import { describe, expect, it } from "vitest";
import { recipes } from "./recipes";
import { cookingGuides, remainingSeconds, resolveAction } from "./cooking-guides";

describe("cooking guidance", () => {
  it("supplies a reviewed action checklist and valid quantity references for every built-in step", () => {
    for (const recipe of recipes) {
      const guides = cookingGuides[recipe.id];
      expect(guides?.length).toBe(recipe.steps.length);
      for (const guide of guides ?? []) {
        expect(guide.actions.length).toBeGreaterThan(1);
        for (const action of guide.actions) expect(resolveAction(action, recipe)).not.toMatch(/\{(?:\d|water)/);
      }
    }
  });
  it("gives every timer an action boundary rather than timing preparation implicitly", () => {
    for (const recipe of recipes) recipe.steps.forEach((step, index) => {
      if (!step.timerMin) return;
      const guide = cookingGuides[recipe.id]?.[index];
      expect(guide?.timerStart?.length).toBeGreaterThan(10);
      expect(guide?.timerAfter).toBeGreaterThanOrEqual(0);
      expect(guide?.timerAfter).toBeLessThan(guide?.actions.length ?? 0);
    });
  });
  it("keeps ingredient quantities available inside adobo actions and scales them with servings", () => {
    const adobo = recipes.find((r) => r.id === "chicken-adobo");
    if (!adobo) throw new Error("Missing adobo");
    const action = cookingGuides[adobo.id]?.[0]?.actions[0];
    if (!action) throw new Error("Missing action");
    const full = resolveAction(action, adobo);
    expect(full).toContain("1 kg chicken thighs");
    expect(full).toContain("½ cup soy sauce");
    expect(full).toContain("8 pcs garlic cloves");
    expect(full).toContain("1 tsp peppercorns");
    expect(resolveAction(action, adobo, 2)).toContain("¼ cup soy sauce");
    expect(resolveAction(action, adobo, 2, true)).toContain("60 ml soy sauce");
  });
  it("uses elapsed wall-clock time so returning to a step does not restart its countdown", () => {
    expect(remainingSeconds(900000, 0)).toBe(15 * 60);
    expect(remainingSeconds(900000, 120000)).toBe(13 * 60);
    expect(remainingSeconds(900000, 900000)).toBe(0);
    expect(remainingSeconds(900000, 920000)).toBe(0);
  });
  it("scales cooking water rather than asking the cook to recalculate it", () => {
    const tinola = recipes.find((r) => r.id === "tinola");
    if (!tinola) throw new Error("Missing tinola");
    expect(resolveAction("Add {water:6}", tinola, 2)).toBe("Add 3 cups water");
    expect(resolveAction("Add {water:6}", tinola, 2, true)).toBe("Add 720 ml water");
  });
});