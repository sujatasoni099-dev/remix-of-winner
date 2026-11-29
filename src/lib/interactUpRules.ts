export type StreakState = {
  days: number;
  pods: number;
  paused: boolean;
};

export function simulateStreakResult(state: StreakState, result: "win" | "loss"): StreakState {
  if (result === "loss") {
    return { ...state, paused: true };
  }

  return { days: state.days + 1, pods: state.pods + 1, paused: false };
}

export function getDemeritMultiplier(offenseNumber: number): 2 | 3 | 4 {
  if (offenseNumber <= 1) return 2;
  if (offenseNumber === 2) return 3;
  return 4;
}

export function requiresPeerReview(points: number): boolean {
  return points >= 32;
}