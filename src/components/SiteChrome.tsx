import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  const linkCls = "rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground";
  const active = { className: "bg-secondary text-foreground" };
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-warm">
            <span className="h-3 w-3 rounded-full bg-primary" />
          </span>
          Точка опоры
        </Link>
        <nav className="flex flex-wrap gap-1">
          <Link to="/topics" className={linkCls} activeProps={active}>Темы</Link>
          <Link to="/self-help" className={linkCls} activeProps={active}>Самопомощь</Link>
          <Link to="/tests" className={linkCls} activeProps={active}>Тесты</Link>
          <Link to="/about" className={linkCls} activeProps={active}>О проекте</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-sky/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 text-sm text-muted-foreground md:flex-row md:justify-between">
        <p className="font-display font-semibold text-foreground">Точка опоры — навигатор по психологии для подростков</p>
        <p>Детский телефон доверия: <a href="tel:88002000122" className="font-bold text-primary">8-800-2000-122</a> · бесплатно, анонимно</p>
      </div>
    </footer>
  );
}
