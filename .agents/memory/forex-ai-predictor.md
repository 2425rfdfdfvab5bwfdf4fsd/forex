---
name: Forex AI Predictor — Stack & Config
description: Key decisions and gotchas for the Forex AI Predictor Next.js 14 app on Replit.
---

# Forex AI Predictor — Stack & Config Notes

## Tailwind v4 with Next.js 14
- Installed version is tailwindcss@4.x — uses `@import "tailwindcss"` in CSS (not `@tailwind base/components/utilities`)
- PostCSS plugin is `@tailwindcss/postcss` (separate package), NOT `tailwindcss` directly
- No `tailwind.config.ts` needed for basic setup in v4 (CSS-first config)
- Custom CSS vars (--bg-primary etc.) used throughout instead of Tailwind utility classes for the dark theme

**Why:** Tailwind v4 shipped a breaking config change; using v3 syntax silently produces no styles.

## Groq SDK usage
- Primary model: `llama-3.3-70b-versatile` with `response_format: { type: 'json_object' }`
- Fallback model: `mixtral-8x7b-32768`
- System prompt is built server-side from `training-data/*.md` files via `readFileSync`
- API key stored as `GROQ_API_KEY` secret

## Next.js config
- `allowedDevOrigins: ['*.replit.dev', '*.pike.replit.dev']` required to suppress cross-origin RSC warning in Replit preview
- Port 5000 (`next dev -p 5000`) for Replit webview

## Training data
- Lives in `training-data/` at project root: course-notes.md, patterns.md, risk-management.md, trading-psychology.md
- Injected into every AI request via `lib/systemPrompt.ts` — update files to change AI behavior, no code changes needed

## Journal
- Phase 1: browser localStorage only (`lib/journal.ts`)
- Key: `forex_ai_journal`
