import { describe, it, expect } from "vitest";
import { estimateMonthly, money } from "@/lib/payment";

describe("payment math", () => {
  it("is zero when fully covered by down payment", () => {
    expect(estimateMonthly(20000, 20000, 60)).toBe(0);
  });
  it("produces a sane monthly payment", () => {
    const m = estimateMonthly(27980, 3000, 60, 0.089);
    expect(m).toBeGreaterThan(400);
    expect(m).toBeLessThan(700);
  });
  it("formats money", () => {
    expect(money(27980)).toBe("$27,980");
  });
});
