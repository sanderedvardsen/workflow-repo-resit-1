import { describe, it, expect } from "vitest";
import calculateTotalCookingTime from "../calculateTotalCookingTime.js";

describe("calculateTotalCookingTime", () => {
  it("should correctly add two positive numbers", () => {
    expect(calculateTotalCookingTime(10, 20)).toBe(30);
    expect(calculateTotalCookingTime(5, 15)).toBe(20);
    expect(calculateTotalCookingTime(30, 45)).toBe(75);
  });

  it("should handle zero values", () => {
    expect(calculateTotalCookingTime(0, 0)).toBe(0);
    expect(calculateTotalCookingTime(10, 0)).toBe(10);
    expect(calculateTotalCookingTime(0, 20)).toBe(20);
  });

  it("should treat negative values as zero", () => {
    expect(calculateTotalCookingTime(-10, 20)).toBe(20);
    expect(calculateTotalCookingTime(10, -20)).toBe(10);
    expect(calculateTotalCookingTime(-10, -20)).toBe(0);
  });

  it("should return 0 for non-numeric inputs (strings)", () => {
    expect(calculateTotalCookingTime("10", 20)).toBe(0);
    expect(calculateTotalCookingTime(10, "20")).toBe(0);
    expect(calculateTotalCookingTime("10", "20")).toBe(0);
  });

  it("should return 0 for null inputs", () => {
    expect(calculateTotalCookingTime(null, 20)).toBe(0);
    expect(calculateTotalCookingTime(10, null)).toBe(0);
    expect(calculateTotalCookingTime(null, null)).toBe(0);
  });

  it("should return 0 for undefined inputs", () => {
    expect(calculateTotalCookingTime(undefined, 20)).toBe(0);
    expect(calculateTotalCookingTime(10, undefined)).toBe(0);
    expect(calculateTotalCookingTime(undefined, undefined)).toBe(0);
  });

  it("should return 0 for missing arguments", () => {
    expect(calculateTotalCookingTime()).toBe(0);
  });
});
