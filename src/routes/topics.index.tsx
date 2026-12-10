import { createFileRoute, Link } from "@tanstack/react-router";
import { topics } from "@/data/topics";

export const Route = createFileRoute("/topics/")({
  head: () => ({
    meta: [
      { title: "Темы — Точка опоры" },
      { name: "description", content: "Статьи для подростков о дружбе, конфликтах, буллинге, самооценке, стрессе и зависимостях." },
      { property: "og:title", content: "Темы — Точка опоры" },
      { property: "og:description", content: "Выбери, что тебя волнует, и разберись вместе с нами." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TopicsPage,
});

function TopicsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-16">
      <h1 className="text-4xl font-bold md:text-5xl">Темы</h1>
      <p className="mt-3 max-w-lg text-muted-foreground">Выбери то, что волнует тебя сейчас.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {topics.map((t) => (
          <Link key={t.slug} to="/topics/$slug" params={{ slug: t.slug }} className={`flex gap-5 rounded-3xl p-7 transition-all hover:-translate-y-1 hover:shadow-soft ${t.tone === "sky" ? "bg-sky" : "bg-peach"}`}>
            <span className="text-5xl">{t.emoji}</span>
            <div>
              <h2 className="text-xl font-bold">{t.title}</h2>
              <p className="mt-2 text-muted-foreground">{t.short}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
