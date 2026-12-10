import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/self-help")({
  head: () => ({
    meta: [
      { title: "Самопомощь — Точка опоры" },
      { name: "description", content: "Техники, которые можно сделать самому прямо сейчас: дыхание, заземление 5-4-3-2-1, что делать при тревоге, злости и бессоннице." },
      { property: "og:title", content: "Самопомощь — Точка опоры" },
      { property: "og:description", content: "Простые проверенные техники, чтобы стало легче прямо сейчас." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SelfHelp,
});

const phases = ["Вдох", "Задержка", "Выдох", "Задержка"];

function Breathing() {
  const [on, setOn] = useState(false);
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setT((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [on]);
  const phase = Math.floor(t / 4) % 4;
  const big = phase === 0 || phase === 1;
  return (
    <div className="flex flex-col items-center rounded-3xl bg-sky p-10 text-center">
      <h2 className="text-2xl font-bold">Квадратное дыхание</h2>
      <p className="mt-2 max-w-sm text-muted-foreground">4 секунды вдох, 4 задержка, 4 выдох, 4 задержка. Успокаивает нервную систему за 1–2 минуты.</p>
      <div className="my-10 grid h-56 w-56 place-items-center">
        <div className={`grid place-items-center rounded-full bg-warm shadow-soft transition-all duration-[4000ms] ease-in-out ${on && big ? "h-56 w-56" : "h-28 w-28"}`}>
          <span className="font-display text-xl font-bold">{on ? phases[phase] : "Готов?"}</span>
          {on && <span className="text-sm text-muted-foreground">{4 - (t % 4)}</span>}
        </div>
      </div>
      <button onClick={() => { setOn(!on); setT(0); }} className="rounded-full bg-primary px-8 py-3 font-semibold text-primary-foreground">{on ? "Стоп" : "Начать"}</button>
    </div>
  );
}

const grounding = [
  ["5", "вещей, которые ты видишь"],
  ["4", "вещи, которые можешь потрогать"],
  ["3", "звука, которые слышишь"],
  ["2", "запаха, которые чувствуешь"],
  ["1", "вкус во рту"],
];

const situations = [
  { emoji: "😰", title: "Накрывает тревога", steps: ["Сделай медленный выдох длиннее вдоха", "Пройди упражнение 5-4-3-2-1", "Напомни себе: «Это паника, она пройдёт через несколько минут»", "Умойся холодной водой"] },
  { emoji: "😡", title: "Очень злюсь", steps: ["Уйди из ситуации на 10 минут", "Сожми кулаки на 5 секунд и отпусти — 3 раза", "Выплесни энергию: пробежка, отжимания, подушка", "Потом опиши, что именно задело"] },
  { emoji: "😔", title: "Грустно и пусто", steps: ["Сделай одно маленькое дело: душ, кровать, чай", "Выйди на улицу хотя бы на 10 минут", "Напиши кому-то одно сообщение", "Включи то, что раньше радовало, даже без желания"] },
  { emoji: "🌙", title: "Не могу уснуть", steps: ["Убери телефон за 30 минут до сна", "Выпиши все мысли на бумагу", "Дыхание 4-7-8: вдох 4, задержка 7, выдох 8", "Не лежи больше 20 минут — встань и почитай"] },
];

const prompts = [
  "Что сегодня получилось, даже если это мелочь?",
  "Что бы я сказал(а) лучшему другу в моей ситуации?",
  "Что сейчас в моих силах, а что нет?",
  "За что я могу себя сегодня поблагодарить?",
  "Что меня зарядило на этой неделе, а что опустошило?",
  "Какой один маленький шаг я сделаю завтра?",
];

function SelfHelp() {
  const [p, setP] = useState(0);
  return (
    <div className="mx-auto max-w-5xl px-5 pt-16">
      <h1 className="text-4xl font-bold md:text-5xl">Самопомощь</h1>
      <p className="mt-3 max-w-xl text-lg text-muted-foreground">Техники из когнитивно-поведенческой терапии и майндфулнесс, которые можно сделать самому — прямо сейчас.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Breathing />
        <div className="rounded-3xl bg-peach p-10">
          <h2 className="text-2xl font-bold">Заземление 5-4-3-2-1</h2>
          <p className="mt-2 text-muted-foreground">Возвращает в «здесь и сейчас», когда мысли несутся по кругу. Назови:</p>
          <ul className="mt-6 space-y-3">
            {grounding.map(([n, txt]) => (
              <li key={n} className="flex items-center gap-4 rounded-2xl bg-card p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary font-display font-bold text-primary-foreground">{n}</span>
                <span className="font-semibold">{txt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className="mt-16 text-3xl font-bold">Если прямо сейчас…</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {situations.map((s) => (
          <div key={s.title} className="rounded-3xl border border-border bg-card p-7">
            <h3 className="text-xl font-bold">{s.emoji} {s.title}</h3>
            <ol className="mt-4 space-y-2">
              {s.steps.map((st, i) => (
                <li key={st} className="flex gap-3"><span className="font-display font-bold text-primary">{i + 1}.</span>{st}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-3xl bg-warm p-10 text-center">
        <h2 className="text-2xl font-bold">Вопрос для дневника</h2>
        <p className="mx-auto mt-6 max-w-lg font-display text-2xl font-semibold">«{prompts[p]}»</p>
        <button onClick={() => setP((p + 1) % prompts.length)} className="mt-6 rounded-full bg-card px-6 py-3 font-semibold">Другой вопрос</button>
      </div>

      <div className="mt-10 rounded-3xl border-2 border-destructive/40 p-7">
        <p className="font-bold">Самопомощь не всегда достаточно — и это нормально.</p>
        <p className="mt-2 text-muted-foreground">Если плохо больше двух недель, есть мысли причинить себе вред или кажется, что выхода нет — позвони на детский телефон доверия <a href="tel:88002000122" className="font-bold text-primary">8-800-2000-122</a> (бесплатно, анонимно, круглосуточно) или в экстренных случаях — 112.</p>
      </div>
    </div>
  );
}
