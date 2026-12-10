import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import { topics } from "@/data/topics";
import { quizzes } from "@/data/tests";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Точка опоры — психология для подростков" },
      { name: "description", content: "Навигатор по психологии для подростков: дружба, конфликты, буллинг, самооценка, стресс и зависимости." },
      { property: "og:title", content: "Точка опоры — психология для подростков" },
      { property: "og:description", content: "Понятные статьи и тесты о том, что волнует подростков." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <img src={hero} alt="Подросток сидит на скале над облаками" width={1536} height={1024} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-5 py-28 md:py-40">
          <p className="mb-4 inline-block rounded-full bg-card/80 px-4 py-1.5 text-sm font-semibold text-primary">Навигатор по психологии</p>
          <h1 className="max-w-xl text-5xl font-bold leading-tight md:text-6xl">Найди свою точку опоры</h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">Честно и без нотаций — о дружбе, конфликтах, буллинге, самооценке и о том, как справляться, когда тяжело.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/topics" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5">Выбрать тему</Link>
            <Link to="/tests" className="rounded-full bg-card px-6 py-3 font-semibold text-foreground transition-transform hover:-translate-y-0.5">Пройти тест</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <h2 className="text-3xl font-bold">О чём поговорим</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <Link key={t.slug} to="/topics/$slug" params={{ slug: t.slug }} className={`group rounded-3xl p-7 transition-all hover:-translate-y-1 hover:shadow-soft ${t.tone === "sky" ? "bg-sky" : "bg-peach"}`}>
              <span className="text-4xl">{t.emoji}</span>
              <h3 className="mt-4 text-xl font-bold">{t.title}</h3>
              <p className="mt-2 text-muted-foreground">{t.short}</p>
              <span className="mt-4 inline-block font-semibold text-primary group-hover:underline">Читать →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="rounded-3xl bg-warm p-10 md:p-14">
          <h2 className="text-3xl font-bold">Разберись в себе за 2 минуты</h2>
          <p className="mt-3 max-w-lg text-muted-foreground">Короткие тесты помогут понять, что происходит, и подскажут, куда двигаться дальше.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {quizzes.map((q) => (
              <Link key={q.id} to="/tests/$id" params={{ id: q.id }} className="rounded-2xl bg-card p-6 transition-transform hover:-translate-y-1">
                <span className="text-3xl">{q.emoji}</span>
                <h3 className="mt-3 font-bold">{q.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{q.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
