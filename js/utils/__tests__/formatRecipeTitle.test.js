import { describe, it, expect } from "vitest";
import { formatRecipeTitle } from "../formatRecipeTitle.js";

describe("formatRecipeTitle", () => {
  it("should correctly capitalize the first letter of each word", () => {
    expect(formatRecipeTitle("chocolate cake")).toBe("Chocolate Cake");
    expect(formatRecipeTitle("pasta carbonara")).toBe("Pasta Carbonara");
    expect(formatRecipeTitle("banana bread")).toBe("Banana Bread");
  });

  it("should handle all lowercase input", () => {
    expect(formatRecipeTitle("apple pie")).toBe("Apple Pie");
    expect(formatRecipeTitle("chicken soup")).toBe("Chicken Soup");
  });

  it("should handle all uppercase input", () => {
    expect(formatRecipeTitle("CHOCOLATE CAKE")).toBe("Chocolate Cake");
    expect(formatRecipeTitle("PASTA CARBONARA")).toBe("Pasta Carbonara");
  });

  it("should handle mixed case input", () => {
    expect(formatRecipeTitle("cHoCoLaTe CaKe")).toBe("Chocolate Cake");
    expect(formatRecipeTitle("PaStA cArBoNaRa")).toBe("Pasta Carbonara");
  });

  it("should return empty string for missing argument", () => {
    expect(formatRecipeTitle()).toBe("");
  });

  it("should return empty string for empty argument", () => {
    expect(formatRecipeTitle("")).toBe("");
    expect(formatRecipeTitle(null)).toBe("");
    expect(formatRecipeTitle(undefined)).toBe("");
  });

  it("should handle multiple spaces between words", () => {
    expect(formatRecipeTitle("chocolate  cake")).toBe("Chocolate  Cake");
    expect(formatRecipeTitle("pasta   carbonara")).toBe("Pasta   Carbonara");
  });
});
