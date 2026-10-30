import { describe, expect, it } from "vitest";
import { convert } from "./convert";

describe("convert", () => {
  it("1 cup flour is 125 g", () => expect(convert(1, "cup", "g", "All-purpose flour")).toBe(125));
  it("1 cup sugar is 200 g", () => expect(convert(1, "cup", "g", "White sugar")).toBe(200));
  it("1 cup is 16 tbsp", () => expect(convert(1, "cup", "tbsp", "Water / milk")).toBe(16));
  it("227 g butter is 1 cup", () => expect(convert(227, "g", "cup", "Butter")).toBe(1));
});
