import { describe, it, expect } from "vitest";
import { getQuiz, getResult } from "./tests";

describe("getResult", () => {
  const quiz = getQuiz("stress")!;
  it("low score gives first result", () => {
    expect(getResult(quiz, 0).title).toBe("Всё под контролем");
  });
  it("boundary score stays in its band", () => {
    expect(getResult(quiz, 6).title).toBe("Всё под контролем");
    expect(getResult(quiz, 7).title).toBe("Нагрузка растёт");
  });
  it("max score gives last result", () => {
    expect(getResult(quiz, 18).title).toBe("Пора позаботиться о себе");
  });
});
