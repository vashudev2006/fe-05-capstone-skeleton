# CLAUDE.md

1. Keep the app router-first and use server components unless interactivity is required.
2. Keep the shared shell, navigation, and design tokens consistent across all routes.
3. Never add secrets to the repo; deployment should stay GitHub-to-Vercel clean.
4. The health page should fetch from the local API route so the preview proves the app is alive.
