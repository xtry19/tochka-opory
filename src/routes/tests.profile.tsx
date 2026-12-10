import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { bandFor, bandLabel, scaleInfo, scoreSdq, sdqAnswers, sdqItems, type Band, type Scale } from "@/data/sdq";

export const Route = createFileRoute("/tests/profile")({
  head: () => ({
    meta: [
      { title: "Большой тест: мой психологический профиль — Точка опоры" },
      { name: "description", content: "25 вопросов на основе SDQ — международного опросника для подростков 11–17 лет. Профиль по 5 сферам." },
      { property: "og:title", content: "Большой тест: мой психологический профиль" },
      { property: "og:description", content: "Научно проверенный опросник SDQ: эмоции, поведение, внимание, дружба, сильные стороны." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfileTest,
});

const bandColor: Record<Band, string> = {
  norm: "bg-sky-deep",
  slight: "bg-peach",
  high: "bg-peach-deep",
  veryHigh: "bg-destructive",
};

function ProfileTest() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step >= sdqItems.length;

  if (!started) {
    return (
      <div className="mx-auto max-w-2xl px-5 pt-12">
        <Link to="/tests" className="text-sm font-semibold text-primary">← Все тесты</Link>
        <div className="mt-6 rounded-3xl bg-warm p-10">
          <p className="text-sm font-semibold text-primary">Большой тест · ~5 минут</p>
          <h1 className="mt-2 text-4xl font-bold">Мой психологический профиль</h1>
          <p className="mt-4 text-lg">25 утверждений. Отвечай, как было у тебя <b>за последние полгода</b>. Правильных ответов нет.</p>
        </div>
        <div className="mt-6 space-y-3 rounded-3xl border border-border bg-card p-7 text-sm text-muted-foreground">
          <p><b className="text-foreground">На чём основан.</b> Опросник «Сильные стороны и трудности» (SDQ, Р. Гудман, 1997) — один из самых изученных скрининговых инструментов в мире. Его используют психологи и врачи в 80+ странах, есть валидированная русская версия.</p>
          <p><b className="text-foreground">Что он покажет.</b> Профиль по пяти сферам и где стоит обратить внимание. Это не диагноз и не «психоанализ» — поставить диагноз может только специалист при личной встрече.</p>
          <p><b className="text-foreground">Приватность.</b> Ответы остаются только в твоём браузере и никуда не отправляются.</p>
        </div>
        <button onClick={() => setStarted(true)} className="mt-6 w-full rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground shadow-soft">Начать</button>
      </div>
    );
  }

  if (done) {
    const { scales, total } = scoreSdq(answers);
    const totalBand = bandFor("total", total);
    return (
      <div className="mx-auto max-w-3xl px-5 pt-12">
        <div className="rounded-3xl bg-warm p-10 text-center">
          <p className="text-sm font-semibold text-muted-foreground">Общий уровень трудностей</p>
          <p className="mt-2 font-display text-6xl font-bold">{total}<span className="text-2xl text-muted-foreground"> / 40</span></p>
          <p className="mt-2 text-xl font-bold">{bandLabel[totalBand]}</p>
          <p className="mx-auto mt-3 max-w-lg">
            {totalBand === "norm" && "Большинство подростков набирают столько же. Отличный повод поддерживать то, что работает."}
            {totalBand === "slight" && "Есть сферы, которым стоит уделить внимание. Посмотри подробности ниже и загляни в «Самопомощь»."}
            {(totalBand === "high" || totalBand === "veryHigh") && "Похоже, сейчас тебе непросто. Это не приговор — но с этим лучше не оставаться одному. Поговори со школьным психологом, близким взрослым или позвони 8-800-2000-122 (бесплатно, анонимно)."}
          </p>
        </div>
        <h2 className="mt-12 text-2xl font-bold">Твой профиль</h2>
        <div className="mt-5 space-y-4">
          {(Object.keys(scaleInfo) as Scale[]).map((s) => {
            const band = bandFor(s, scales[s]);
            return (
              <div key={s} className="rounded-3xl bg-card p-6 shadow-soft">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold">{scaleInfo[s].title}</h3>
                  <span className="text-sm font-semibold">{scales[s]} / 10 · {bandLabel[band]}</span>
                </div>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${bandColor[band]}`} style={{ width: `${scales[s] * 10}%` }} />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{scaleInfo[s].desc}</p>
                {band !== "norm" && (
                  <Link to="/topics/$slug" params={{ slug: scaleInfo[s].topic }} className="mt-2 inline-block text-sm font-semibold text-primary">Почитать об этом →</Link>
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-xs text-muted-foreground">Методика: SDQ self-report 11–17, © Robert Goodman (sdqinfo.org). Используется в учебных некоммерческих целях. Результат — скрининг, а не диагноз.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={() => setAnswers([])} className="rounded-full bg-secondary px-6 py-3 font-semibold">Пройти заново</button>
          <Link to="/self-help" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Что можно сделать самому</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-5 pt-12">
      <h1 className="text-2xl font-bold">Мой психологический профиль</h1>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-warm transition-all" style={{ width: `${(step / sdqItems.length) * 100}%` }} />
      </div>
      <div key={step} className="mt-8 animate-in fade-in slide-in-from-bottom-2 rounded-3xl bg-card p-8 shadow-soft">
        <p className="text-sm font-semibold text-muted-foreground">{step + 1} из {sdqItems.length}</p>
        <h2 className="mt-3 text-2xl font-bold">{sdqItems[step]?.text}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {sdqAnswers.map((label, v) => (
            <button key={label} onClick={() => setAnswers([...answers, v])} className="rounded-2xl border-2 border-border bg-background px-4 py-4 font-semibold transition-colors hover:border-sky-deep hover:bg-sky">{label}</button>
          ))}
        </div>
        {step > 0 && <button onClick={() => setAnswers(answers.slice(0, -1))} className="mt-5 text-sm font-semibold text-muted-foreground hover:text-foreground">← Назад</button>}
      </div>
    </div>
  );
}
