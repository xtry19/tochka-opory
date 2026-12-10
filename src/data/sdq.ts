// SDQ — Strengths and Difficulties Questionnaire, self-report 11–17 (R. Goodman, 1997).
// Validated international screening tool. Scoring per sdqinfo.org, 4-band self-report cut-offs.
export type Scale = "emotional" | "conduct" | "hyper" | "peer" | "prosocial";

export const sdqAnswers = ["Неверно", "Отчасти верно", "Точно верно"];

export const sdqItems: { text: string; scale: Scale; reverse?: boolean }[] = [
  { text: "Я стараюсь быть доброжелательным с людьми, мне важны их чувства", scale: "prosocial" },
  { text: "Я неусидчив(а), не могу долго оставаться на месте", scale: "hyper" },
  { text: "У меня часто болит голова, живот или бывает тошнота", scale: "emotional" },
  { text: "Я обычно делюсь с другими (едой, вещами, играми)", scale: "prosocial" },
  { text: "Я сильно злюсь и часто выхожу из себя", scale: "conduct" },
  { text: "Мне больше нравится быть одному, чем со сверстниками", scale: "peer" },
  { text: "Обычно я делаю то, что меня просят", scale: "conduct", reverse: true },
  { text: "Я много беспокоюсь", scale: "emotional" },
  { text: "Я помогаю, если кто-то ушибся, расстроен или заболел", scale: "prosocial" },
  { text: "Я постоянно ёрзаю или верчусь", scale: "hyper" },
  { text: "У меня есть хотя бы один хороший друг", scale: "peer", reverse: true },
  { text: "Я часто дерусь, могу заставить других делать то, что хочу", scale: "conduct" },
  { text: "Мне часто бывает грустно, тоскливо, хочется плакать", scale: "emotional" },
  { text: "Сверстники в целом ко мне хорошо относятся", scale: "peer", reverse: true },
  { text: "Я легко отвлекаюсь, мне трудно сосредоточиться", scale: "hyper" },
  { text: "Я нервничаю в новой обстановке, легко теряю уверенность", scale: "emotional" },
  { text: "Я добр(а) к младшим", scale: "prosocial" },
  { text: "Меня часто обвиняют во лжи или обмане", scale: "conduct" },
  { text: "Другие ребята дразнят или задирают меня", scale: "peer" },
  { text: "Я часто сам(а) предлагаю помощь другим", scale: "prosocial" },
  { text: "Я думаю, прежде чем что-то сделать", scale: "hyper", reverse: true },
  { text: "Я беру чужие вещи", scale: "conduct" },
  { text: "Со взрослыми мне легче, чем со сверстниками", scale: "peer" },
  { text: "У меня много страхов, я легко пугаюсь", scale: "emotional" },
  { text: "Я довожу начатое до конца, у меня хорошее внимание", scale: "hyper", reverse: true },
];

export type Band = "norm" | "slight" | "high" | "veryHigh";

// [maxNorm, maxSlight, maxHigh] — higher = more difficulty. Prosocial is inverted.
const cutoffs: Record<Exclude<Scale, "prosocial"> | "total", [number, number, number]> = {
  emotional: [4, 5, 6],
  conduct: [2, 3, 4],
  hyper: [5, 6, 7],
  peer: [2, 3, 4],
  total: [14, 17, 19],
};

export function scoreSdq(answers: number[]) {
  const scales: Record<Scale, number> = { emotional: 0, conduct: 0, hyper: 0, peer: 0, prosocial: 0 };
  sdqItems.forEach((item, i) => {
    const a = answers[i] ?? 0;
    scales[item.scale] += item.reverse ? 2 - a : a;
  });
  const total = scales.emotional + scales.conduct + scales.hyper + scales.peer;
  return { scales, total };
}

export function bandFor(scale: Scale | "total", score: number): Band {
  if (scale === "prosocial") {
    if (score >= 7) return "norm";
    if (score === 6) return "slight";
    if (score === 5) return "high";
    return "veryHigh";
  }
  const [a, b, c] = cutoffs[scale];
  if (score <= a) return "norm";
  if (score <= b) return "slight";
  if (score <= c) return "high";
  return "veryHigh";
}

export const bandLabel: Record<Band, string> = {
  norm: "В пределах нормы",
  slight: "Немного выше обычного",
  high: "Повышено",
  veryHigh: "Сильно повышено",
};

export const scaleInfo: Record<Scale, { title: string; desc: string; topic: string }> = {
  emotional: { title: "Эмоциональное состояние", desc: "Тревога, грусть, страхи, телесные симптомы стресса.", topic: "trudnosti" },
  conduct: { title: "Поведение и злость", desc: "Вспышки гнева, конфликты, нарушение правил.", topic: "konflikty" },
  hyper: { title: "Внимание и энергия", desc: "Неусидчивость, сложности с концентрацией.", topic: "trudnosti" },
  peer: { title: "Отношения со сверстниками", desc: "Одиночество, трудности в дружбе, травля.", topic: "sverstniki" },
  prosocial: { title: "Сильные стороны: забота о других", desc: "Доброта, готовность помочь. Здесь чем больше — тем лучше.", topic: "samoocenka" },
};
