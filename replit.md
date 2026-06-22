# Forex AI Predictor

A web app that provides AI-powered Forex trade predictions. The user pastes a ChatGPT chart analysis, and the AI — trained via system prompt injection on SMC, ICT, and professional trading course knowledge — outputs a structured trade recommendation.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Groq API (Llama 3.3 70B primary, Mixtral fallback)
- **Storage**: Browser localStorage (Phase 1)
- **Hosting**: Replit

## Pages
- `/` — Predictor: form + AI prediction output card
- `/journal` — Trade journal with outcomes, stats, and CSV export

## Required Environment Variable
- `GROQ_API_KEY` — Groq API key (add via Secrets tab)

## Training Data
The AI knowledge base lives in `training-data/`. Update these files to improve predictions:
- `training-data/course-notes.md` — SMC/ICT strategy notes
- `training-data/patterns.md` — Candlestick and chart pattern reference
- `training-data/risk-management.md` — Risk rules and confluence scoring

## User Preferences
- Dark trading platform aesthetic with navy/charcoal backgrounds
- Green for BUY, Red for SELL, Gray for NO TRADE
- Monospace font for price levels
