import { createFileRoute, Link } from "@tanstack/react-router";
import { quizzes } from "@/data/tests";

export const Route = createFileRoute("/tests/")({
  head: () => ({
    meta: [
      { title: "Тесты — Точка опоры" },
      { name: "description", content: "Короткие психологические тесты для подростков: самооценка, стресс, цифровые привычки." },
      { property: "og:title", content: "Тесты — Точка опоры" },
      { property: "og:description", content: "Разберись в себе за пару минут." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TestsPage,
});

function TestsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-16">
      <h1 className="text-4xl font-bold md:text-5xl">Тесты</h1>
      <p className="mt-3 max-w-lg text-muted-foreground">Это не диагноз, а повод задуматься о себе. Ответы никуда не сохраняются.</p>
      <Link to="/tests/profile" className="mt-10 block rounded-3xl bg-warm p-10 shadow-soft transition-transform hover:-translate-y-1">
        <p className="text-sm font-semibold text-primary">Большой тест · 25 вопросов · на основе SDQ</p>
        <h2 className="mt-2 text-3xl font-bold">🧭 Мой психологический профиль</h2>
        <p className="mt-2 max-w-xl text-muted-foreground">Международный проверенный опросник: эмоции, поведение, внимание, дружба и сильные стороны.</p>
      </Link>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {quizzes.map((q, i) => (
          <Link key={q.id} to="/tests/$id" params={{ id: q.id }} className={`rounded-3xl p-8 transition-all hover:-translate-y-1 hover:shadow-soft ${i % 2 ? "bg-peach" : "bg-sky"}`}>
            <span className="text-5xl">{q.emoji}</span>
            <h2 className="mt-4 text-xl font-bold">{q.title}</h2>
            <p className="mt-2 text-muted-foreground">{q.short}</p>
            <span className="mt-5 inline-block rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Начать</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
