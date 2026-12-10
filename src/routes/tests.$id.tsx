import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { answerOptions, getQuiz, getResult } from "@/data/tests";

export const Route = createFileRoute("/tests/$id")({
  loader: ({ params }) => {
    const quiz = getQuiz(params.id);
    if (!quiz) throw notFound();
    return quiz;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `Тест: ${loaderData.title} — Точка опоры` },
          { name: "description", content: loaderData.short },
          { property: "og:title", content: `Тест: ${loaderData.title}` },
          { property: "og:description", content: loaderData.short },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Тест не найден — Точка опоры" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="text-3xl font-bold">Такого теста нет</h1>
      <Link to="/tests" className="mt-4 inline-block font-semibold text-primary">← Ко всем тестам</Link>
    </div>
  ),
  component: QuizPage,
});

function QuizPage() {
  const quiz = Route.useLoaderData();
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step >= quiz.questions.length;
  const score = answers.reduce((a, b) => a + b, 0);
  const result = getResult(quiz, score);

  return (
    <div className="mx-auto max-w-2xl px-5 pt-12">
      <Link to="/tests" className="text-sm font-semibold text-primary">← Все тесты</Link>
      <h1 className="mt-4 text-3xl font-bold md:text-4xl">{quiz.emoji} {quiz.title}</h1>

      <div className="mt-6 h-2 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-warm transition-all" style={{ width: `${(step / quiz.questions.length) * 100}%` }} />
      </div>

      {!done ? (
        <div key={step} className="mt-8 animate-in fade-in slide-in-from-bottom-2 rounded-3xl bg-card p-8 shadow-soft">
          <p className="text-sm font-semibold text-muted-foreground">Вопрос {step + 1} из {quiz.questions.length}</p>
          <h2 className="mt-3 text-2xl font-bold">{quiz.questions[step]}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {answerOptions.map((label, value) => (
              <button key={label} onClick={() => setAnswers([...answers, value])} className="rounded-2xl border-2 border-border bg-background px-5 py-4 text-left font-semibold transition-colors hover:border-sky-deep hover:bg-sky">
                {label}
              </button>
            ))}
          </div>
          {step > 0 && (
            <button onClick={() => setAnswers(answers.slice(0, -1))} className="mt-5 text-sm font-semibold text-muted-foreground hover:text-foreground">← Назад</button>
          )}
        </div>
      ) : (
        <div className="mt-8 animate-in fade-in zoom-in-95 rounded-3xl bg-warm p-10 text-center">
          <p className="text-sm font-semibold text-muted-foreground">Твой результат</p>
          <h2 className="mt-2 text-3xl font-bold">{result.title}</h2>
          <p className="mx-auto mt-4 max-w-md text-lg">{result.text}</p>
          <p className="mt-6 text-xs text-muted-foreground">Тест не заменяет консультацию специалиста.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={() => setAnswers([])} className="rounded-full bg-card px-6 py-3 font-semibold">Пройти заново</button>
            <Link to="/topics" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">К темам</Link>
          </div>
        </div>
      )}
    </div>
  );
}
