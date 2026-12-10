import { describe, it, expect } from "vitest";
import { bandFor, scoreSdq, sdqItems } from "./sdq";

describe("SDQ scoring", () => {
  it("has 25 items, 5 per scale", () => {
    expect(sdqItems).toHaveLength(25);
    expect(sdqItems.filter((i) => i.scale === "peer")).toHaveLength(5);
  });
  it("reverse items score 2 when answered 'Неверно'", () => {
    const { scales, total } = scoreSdq(Array(25).fill(0));
    expect(scales.conduct).toBe(2);
    expect(scales.peer).toBe(4);
    expect(scales.hyper).toBe(4);
    expect(total).toBe(10);
  });
  it("total uses self-report cut-offs 14/17/19", () => {
    expect(bandFor("total", 14)).toBe("norm");
    expect(bandFor("total", 15)).toBe("slight");
    expect(bandFor("total", 19)).toBe("high");
    expect(bandFor("total", 20)).toBe("veryHigh");
  });
  it("prosocial is inverted", () => {
    expect(bandFor("prosocial", 7)).toBe("norm");
    expect(bandFor("prosocial", 4)).toBe("veryHigh");
  });
});
