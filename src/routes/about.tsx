import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "О проекте и источниках — Точка опоры" },
      { name: "description", content: "Кто делает «Точку опоры», на какие источники мы опираемся и чего мы не обещаем." },
      { property: "og:title", content: "О проекте — Точка опоры" },
      { property: "og:description", content: "Честно о том, кто мы и откуда информация." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const sources = [
  ["ВОЗ — Психическое здоровье подростков", "https://www.who.int/ru/news-room/fact-sheets/detail/adolescent-mental-health"],
  ["ЮНИСЕФ — Как остановить травлю", "https://www.unicef.org/end-violence/how-talk-your-children-about-bullying"],
  ["Детский телефон доверия 8-800-2000-122", "https://telefon-doveria.ru/"],
  ["SDQ — опросник «Сильные стороны и трудности»", "https://www.sdqinfo.org/"],
  ["Проект «Травли.нет»", "https://travli.net/"],
];

function About() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-16">
      <h1 className="text-4xl font-bold md:text-5xl">О проекте</h1>
      <p className="mt-5 text-lg">«Точка опоры» — университетский проект о психологии для подростков. Мы хотим говорить честно, без нотаций и «просто не грусти».</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[["Без осуждения", "Твои чувства — нормальны, даже сложные."], ["Без слежки", "Никаких регистраций, ответы тестов не сохраняются."], ["Без обещаний чуда", "Сайт не заменяет психолога, но подскажет, куда идти."]].map(([t, d]) => (
          <div key={t} className="rounded-3xl bg-sky p-6"><h2 className="font-bold">{t}</h2><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
        ))}
      </div>
      <h2 className="mt-14 text-2xl font-bold">На что мы опираемся</h2>
      <ul className="mt-5 space-y-3">
        {sources.map(([t, u]) => (
          <li key={u}><a href={u} target="_blank" rel="noreferrer" className="block rounded-2xl bg-card p-5 font-semibold shadow-soft transition-transform hover:-translate-y-0.5">{t} <span className="text-primary">↗</span></a></li>
        ))}
      </ul>
    </div>
  );
}
