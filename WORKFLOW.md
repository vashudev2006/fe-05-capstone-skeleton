# FE-05 Workflow

## What I built

- A Next.js App Router scaffold
- A shared root layout with navigation
- Placeholder pages for `/about`, `/roadmap`, and `/deploy`
- A client-side `/health` page that fetches data from `/api/health`
- Tailwind-based design tokens in `globals.css`

## Why this shape

The assignment asked for a deployable skeleton, so the structure stays simple:
server components for static screens, one client component where fetching is useful,
and a local API route to prove the app works in a deployed preview.

## Deployment note

The repo is set up for a GitHub-to-Vercel flow, which gives preview deployments on every push.
