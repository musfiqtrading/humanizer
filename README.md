# Cadence — AI Text Humanizer

**Live Demo (Cloudflare Pages):** https://humanizer-3f4.pages.dev  
**GitHub Repository:** https://github.com/musfiqtrading/humanizer

Cadence is an editorial AI text humanizer demo built with **Vite + Vanilla JS + Vanilla CSS**, deployed on **Cloudflare Pages** and structured for a clean drop-in **Supabase** backend.

## Features

- **Multi-pass linguistic humanizer (`src/lib/humanizer.js`)**:
  - Scans and flags 50+ AI clichés, filler openers, and buzzwords with inline annotations (`Inspect cues`).
  - Five tone modes (**Standard**, **Conversational**, **Academic**, **Professional**, **Creative**) and three depth levels (**Light**, **Balanced**, **Deep**).
  - Deterministic seed-based phrasing variation (`Regenerate`) that preserves facts, numbers, URLs, emails, and quoted strings.
  - Real cadence sculpting: sentence-length burstiness analysis, Flesch-Kincaid grade calculation, contraction tuning, and word-level diff highlighting (`Clean` vs `Diff`).
- **Editorial Studio UI (`index.html`, `src/styles/main.css`, `src/main.js`)**:
  - Warm archival-paper aesthetic with light and dark themes, keyboard shortcut (`Cmd/Ctrl + Enter`), one-click samples, copy, and `.txt` export.
- **Supabase-ready Persistence (`src/lib/supabase.js` + `supabase/schema.sql`)**:
  - Runs immediately in **Demo Mode** (`localStorage`) with zero external credentials.
  - Includes a complete PostgreSQL schema (`profiles` and `humanizations` with Row Level Security) and `.env.example` ready for Supabase integration.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Connecting Supabase Later

1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor.
2. Copy `.env.example` to `.env` (and configure the same environment variables in Cloudflare Pages):
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```
3. Install `@supabase/supabase-js` and wire `createClient` inside [`src/lib/supabase.js`](./src/lib/supabase.js) alongside your Auth flow.
4. Optional: To add server-side LLM rewriting behind Cloudflare Pages Functions, move [`supabase/pages-function.example.js`](./supabase/pages-function.example.js) to `functions/api/humanize.js`, set `OPENAI_API_KEY` in Cloudflare Pages environment variables, and set `VITE_HUMANIZE_API_URL=/api/humanize`.

## Deployment (Cloudflare Pages)

- Build command: `npm run build`
- Build output directory: `dist`
- Security and asset cache headers are configured in [`public/_headers`](./public/_headers).
