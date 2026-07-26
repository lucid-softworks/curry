import { describe, expect, expectTypeOf, it, vi } from "vitest";

import { curry } from "../src/index.js";

describe("curry", () => {
  it("curries two, three, and four-argument functions", () => {
    expect(curry((left: number, right: number) => left + right)(1)(2)).toBe(3);
    expect(
      curry((a: string, b: string, c: string) => a + b + c)("a")("b")("c"),
    ).toBe("abc");
    expect(
      curry((a: number, b: number, c: number, d: number) => a + b + c + d)(1)(
        2,
      )(3)(4),
    ).toBe(10);
  });

  it("preserves the target argument and result types", () => {
    const curried = curry((name: string, count: number, enabled: boolean) => ({
      name,
      count,
      enabled,
    }));
    expectTypeOf(curried).toEqualTypeOf<
      (name: string) => (count: number) => (enabled: boolean) => {
        name: string;
        count: number;
        enabled: boolean;
      }
    >();
  });

  it("returns unary functions unchanged", () => {
    const target = vi.fn<(value: number) => number>((value) => value * 2);
    const curried = curry(target);
    expect(curried).toBe(target);
    expect(curried(2)).toBe(4);
  });
});
