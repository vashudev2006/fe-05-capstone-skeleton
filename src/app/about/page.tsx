const stack = [
  "Next.js App Router for routes and layouts",
  "Tailwind CSS v4 for fast styling",
  "Shared design tokens through CSS variables",
  "A client-only health page for the fetch demo",
];

const fileMap = [
  "app/layout.tsx for the root shell",
  "app/page.tsx for the landing page",
  "app/health/page.tsx for live fetched data",
  "app/api/health/route.ts for the JSON endpoint",
];

export default function AboutPage() {
  return (
    <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_rgba(19,32,38,0.06)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--muted)]">
          About the scaffold
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
          Built to be easy to review, easy to deploy, and hard to break.
        </h1>
        <p className="mt-4 text-base leading-7 text-[var(--muted)]">
          The assignment asks for a deployable skeleton, so the app is split
          into clear route segments with a shared shell and only one client-side
          screen where interactivity is actually useful.
        </p>

        <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-4">
          <p className="text-sm font-semibold">File map</p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-[var(--muted)]">
            {fileMap.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-4">
        <article className="rounded-[32px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[0_24px_60px_rgba(19,32,38,0.06)] sm:p-8">
          <h2 className="text-lg font-semibold tracking-[-0.02em]">Tech stack</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-[var(--muted)]">
            {stack.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-[32px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[0_24px_60px_rgba(19,32,38,0.06)] sm:p-8">
          <h2 className="text-lg font-semibold tracking-[-0.02em]">Why this shape</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            Pages stay as server components unless they need a browser event. The
            health screen is the only client component because it has to fetch
            and refresh data in the UI.
          </p>
        </article>
      </section>
    </div>
  );
}
