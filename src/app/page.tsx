import Link from "next/link";

const highlights = [
  {
    title: "Root layout",
    body: "Shared shell, navigation, and metadata live in one place so every route inherits the same structure.",
  },
  {
    title: "Tailwind tokens",
    body: "Color, surface, border, and accent values are defined once and reused across the app.",
  },
  {
    title: "Health check",
    body: "The live route fetches JSON from an internal API endpoint to prove the app is wired end to end.",
  },
];

const quickLinks = [
  { href: "/about", label: "About the shell" },
  { href: "/roadmap", label: "Scaffold roadmap" },
  { href: "/deploy", label: "Deploy checklist" },
  { href: "/health", label: "Live health check" },
];

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_rgba(19,32,38,0.06)] sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--muted)]">
            Assignment FE-05
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.04em] text-[var(--text)] sm:text-5xl">
            Capstone skeleton, deployed
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            A clean Next.js starter with routes, a shared root layout, Tailwind
            design tokens, and a live health page. The goal is to make every
            push land on a preview URL without shipping secrets or half-built
            screens.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/health"
              className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
            >
              Open health check
            </Link>
            <Link
              href="/deploy"
              className="rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Read deploy steps
            </Link>
          </div>
        </div>

        <aside className="rounded-[32px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[0_24px_60px_rgba(19,32,38,0.06)] sm:p-8">
          <p className="text-sm font-semibold text-[var(--text)]">Preview map</p>
          <div className="mt-5 space-y-3">
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-2xl border border-[var(--border)] px-4 py-3 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)] hover:bg-[var(--surface)]"
              >
                <span>{item.label}</span>
                <span className="text-[var(--muted)]">↗</span>
              </Link>
            ))}
          </div>
        </aside>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {highlights.map((item) => (
          <article
            key={item.title}
            className="rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[0_16px_40px_rgba(19,32,38,0.05)]"
          >
            <h2 className="text-lg font-semibold tracking-[-0.02em]">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
