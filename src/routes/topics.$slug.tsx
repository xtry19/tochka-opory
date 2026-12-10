import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getTopic, topics } from "@/data/topics";

export const Route = createFileRoute("/topics/$slug")({
  loader: ({ params }) => {
    const topic = getTopic(params.slug);
    if (!topic) throw notFound();
    return topic;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Точка опоры` },
          { name: "description", content: loaderData.short },
          { property: "og:title", content: `${loaderData.title} — Точка опоры` },
          { property: "og:description", content: loaderData.short },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Тема не найдена — Точка опоры" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="text-3xl font-bold">Такой темы нет</h1>
      <Link to="/topics" className="mt-4 inline-block font-semibold text-primary">← Ко всем темам</Link>
    </div>
  ),
  component: TopicPage,
});

function TopicPage() {
  const t = Route.useLoaderData();
  const others = topics.filter((o) => o.slug !== t.slug).slice(0, 3);
  return (
    <article className="mx-auto max-w-3xl px-5 pt-12">
      <Link to="/topics" className="text-sm font-semibold text-primary">← Все темы</Link>
      <div className={`mt-6 rounded-3xl p-10 ${t.tone === "sky" ? "bg-sky" : "bg-peach"}`}>
        <span className="text-6xl">{t.emoji}</span>
        <h1 className="mt-4 text-4xl font-bold md:text-5xl">{t.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{t.short}</p>
      </div>
      <div className="mt-12 space-y-10">
        {t.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl font-bold">{s.heading}</h2>
            <p className="mt-3 text-lg leading-relaxed text-foreground/85">{s.text}</p>
          </section>
        ))}
      </div>
      <div className="mt-12 rounded-3xl border-2 border-dashed border-sky-deep p-8">
        <h2 className="text-xl font-bold">Запомни главное</h2>
        <ul className="mt-4 space-y-3">
          {t.tips.map((tip) => (
            <li key={tip} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-peach-deep" />{tip}</li>
          ))}
        </ul>
      </div>
      <h2 className="mt-16 text-xl font-bold">Ещё темы</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {others.map((o) => (
          <Link key={o.slug} to="/topics/$slug" params={{ slug: o.slug }} className="rounded-2xl bg-muted p-5 font-semibold transition-colors hover:bg-secondary">
            {o.emoji} {o.title}
          </Link>
        ))}
      </div>
    </article>
  );
}
