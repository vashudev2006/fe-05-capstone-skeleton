const steps = [
  "Push the repo to GitHub.",
  "Import the repo into Vercel.",
  "Keep the default Next.js build command.",
  "Let Vercel create a preview URL for every push.",
  "Paste the live URL into the assignment form.",
];

export default function DeployPage() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
      <section className="rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_rgba(19,32,38,0.06)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--muted)]">
          Deployment
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
          The repo is built so preview deploys are the default.
        </h1>
        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
          The assignment wants a live URL, so the simplest route is a GitHub
          connected Vercel deployment. No custom server, no secret setup, no
          extra plumbing.
        </p>
      </section>

      <section className="rounded-[32px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[0_24px_60px_rgba(19,32,38,0.06)] sm:p-8">
        <h2 className="text-lg font-semibold tracking-[-0.02em]">Checklist</h2>
        <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--muted)]">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-xs font-semibold text-white">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
