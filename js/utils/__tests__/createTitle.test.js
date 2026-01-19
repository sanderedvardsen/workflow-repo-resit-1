import { describe, it, expect, vi, beforeEach } from "vitest";
import { createTitle } from "../createTitle.js";

// Mock the config module
vi.mock("../../config.js", () => ({
  default: {
    siteTitle: "Resit Recipes",
  },
}));

describe("createTitle", () => {
  it("should remove extra spaces from title", () => {
    expect(createTitle("  Home  ")).toBe("Home | Resit Recipes");
    expect(createTitle("   About   Us   ")).toBe("About   Us | Resit Recipes");
  });

  it("should return only site title for missing argument", () => {
    expect(createTitle()).toBe("Resit Recipes");
    expect(createTitle(undefined)).toBe("Resit Recipes");
  });

  it("should return only site title for empty argument", () => {
    expect(createTitle("")).toBe("Resit Recipes");
    expect(createTitle("   ")).toBe("Resit Recipes");
  });

  it("should handle non-string inputs", () => {
    expect(createTitle(123)).toBe("Resit Recipes");
    expect(createTitle(null)).toBe("Resit Recipes");
    expect(createTitle({})).toBe("Resit Recipes");
  });

  it("should create proper title for valid input", () => {
    expect(createTitle("Home")).toBe("Home | Resit Recipes");
    expect(createTitle("Login")).toBe("Login | Resit Recipes");
    expect(createTitle("Forgot Password")).toBe(
      "Forgot Password | Resit Recipes"
    );
  });
});
