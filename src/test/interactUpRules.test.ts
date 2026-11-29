import { describe, expect, it } from "vitest";

import {
  getDemeritMultiplier,
  requiresPeerReview,
  simulateStreakResult,
} from "@/lib/interactUpRules";

describe("InteractUp community rules", () => {
  it("pauses rather than resetting a 14-day streak after a loss", () => {
    expect(simulateStreakResult({ days: 14, pods: 41, paused: false }, "loss")).toEqual({
      days: 14,
      pods: 41,
      paused: true,
    });
  });

  it("advances the streak and resumes it after a win", () => {
    expect(simulateStreakResult({ days: 14, pods: 41, paused: true }, "win")).toEqual({
      days: 15,
      pods: 42,
      paused: false,
    });
  });

  it("applies 2x, 3x, then 4x demerit multipliers", () => {
    expect(getDemeritMultiplier(1)).toBe(2);
    expect(getDemeritMultiplier(2)).toBe(3);
    expect(getDemeritMultiplier(3)).toBe(4);
  });

  it("starts peer review at the 32-point threshold", () => {
    expect(requiresPeerReview(31)).toBe(false);
    expect(requiresPeerReview(32)).toBe(true);
  });
});