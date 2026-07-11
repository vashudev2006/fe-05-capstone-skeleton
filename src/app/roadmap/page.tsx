const phases = [
  {
    name: "Phase 1",
    title: "Scaffold the route tree",
    text: "Add the root layout, homepage, and placeholder screens so navigation works immediately.",
  },
  {
    name: "Phase 2",
    title: "Wire the live preview",
    text: "Connect the repo to Vercel so every GitHub push produces a new preview deployment.",
  },
  {
    name: "Phase 3",
    title: "Verify the fetch path",
    text: "Use the health page to confirm the app can fetch and render JSON before any real product work begins.",
  },
];

export default function RoadmapPage() {
  return (
    <div className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
      <section className="rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_rgba(19,32,38,0.06)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--muted)]">
          Roadmap
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
          Build the skeleton first, then let the feature work land on top.
        </h1>
        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
          This page is a placeholder for the actual product plan. For the
          assignment, it exists mainly to prove the route structure and
          placeholder-screen requirement.
        </p>
      </section>

      <section className="grid gap-4">
        {phases.map((phase) => (
          <article
            key={phase.name}
            className="rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[0_16px_40px_rgba(19,32,38,0.05)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
              {phase.name}
            </p>
            <h2 className="mt-2 text-lg font-semibold tracking-[-0.02em]">
              {phase.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{phase.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
