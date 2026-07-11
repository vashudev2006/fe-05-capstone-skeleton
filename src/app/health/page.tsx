"use client";

import { useCallback, useEffect, useState } from "react";

type HealthPayload = {
  ok: boolean;
  service: string;
  checkedAt: string;
  runtime: string;
  routes: string[];
};

export default function HealthPage() {
  const [data, setData] = useState<HealthPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHealth = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/health", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Request failed with ${response.status}`);
      }

      const payload = (await response.json()) as HealthPayload;
      setData(payload);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to load health data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function initialLoad() {
      try {
        const response = await fetch("/api/health", { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`Request failed with ${response.status}`);
        }

        const payload = (await response.json()) as HealthPayload;
        if (!cancelled) {
          setData(payload);
        }
      } catch (cause) {
        if (!cancelled) {
          setError(cause instanceof Error ? cause.message : "Unable to load health data.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void initialLoad();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
      <section className="rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_rgba(19,32,38,0.06)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--muted)]">
          Health check
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
          This screen proves the deployed app can fetch data.
        </h1>
        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
          A small client-side fetch is enough for the assignment. It gives you a
          visible signal that the build, route, and runtime are all working.
        </p>

        <button
          type="button"
          onClick={() => void loadHealth()}
          className="mt-6 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
        >
          Refresh health
        </button>
      </section>

      <section className="rounded-[32px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[0_24px_60px_rgba(19,32,38,0.06)] sm:p-8">
        {loading ? (
          <p className="text-sm text-[var(--muted)]">Loading health data...</p>
        ) : error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            {error}
          </div>
        ) : data ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                {data.ok ? "OK" : "Needs attention"}
              </span>
              <span className="text-sm text-[var(--muted)]">{data.service}</span>
            </div>

            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                  Checked at
                </dt>
                <dd className="mt-2 text-sm font-medium text-[var(--text)]">
                  {new Date(data.checkedAt).toLocaleString()}
                </dd>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                  Runtime
                </dt>
                <dd className="mt-2 text-sm font-medium text-[var(--text)]">
                  {data.runtime}
                </dd>
              </div>
            </dl>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Routes that ship
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.routes.map((route) => (
                  <span
                    key={route}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-3 py-1 text-xs font-medium text-[var(--text)]"
                  >
                    {route}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
