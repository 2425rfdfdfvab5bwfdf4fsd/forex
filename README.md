# Forex AI Predictor

AI-powered Forex trade predictions trained on professional SMC, ICT, and Price Action strategies.

Paste a ChatGPT chart analysis → get a structured trade recommendation (direction, entry zone, SL, TP1/2/3, confidence, reasoning, and risk management notes) in under 10 seconds.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| AI Primary | Groq — Llama 3.3 70B |
| AI Fallback | Groq — Mixtral 8x7B |
| Storage | Browser localStorage (Phase 1) |
| Hosting | Replit |

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env.local` and fill in your values:
```bash
cp .env.example .env.local
```

Required:
- `GROQ_API_KEY` — get a free key at [console.groq.com](https://console.groq.com)

### 3. Run the development server
```bash
npm run dev        # starts on port 5000
```

---

## Project Structure

```
├── app/                        # Next.js App Router
│   ├── api/predict/route.ts    # POST /api/predict — AI prediction endpoint
│   ├── journal/page.tsx        # Trade journal page
│   ├── globals.css             # Global styles + CSS variables
│   └── layout.tsx              # Root layout with Nav
│
├── components/
│   ├── layout/
│   │   └── Nav.tsx             # Top navigation bar
│   ├── predictor/
│   │   ├── PredictionCard.tsx  # Prediction output card (BUY/SELL/NO TRADE)
│   │   └── LoadingSkeleton.tsx # Skeleton loader while AI processes
│   └── journal/
│       └── OutcomeModal.tsx    # Modal for logging trade outcome
│
├── lib/
│   ├── constants.ts            # PAIRS, TIMEFRAMES, SESSIONS, style maps
│   ├── types.ts                # TypeScript interfaces (Prediction, JournalEntry, etc.)
│   ├── journal.ts              # localStorage read/write service
│   └── systemPrompt.ts         # Builds the AI system prompt from training-data/
│
└── training-data/              # AI knowledge base (plain markdown — edit to update AI)
    ├── course-notes.md         # SMC, ICT, market structure, MTF, sessions
    ├── patterns.md             # Candlestick and chart pattern reference
    ├── risk-management.md      # Position sizing, R-multiple, SL/TP rules
    └── trading-psychology.md   # Mark Douglas framework, fear/euphoria
```

---

## How to Update the AI's Knowledge

Edit any file in `training-data/` — the AI automatically uses the updated content on the next prediction. No retraining, no code changes, no redeployment needed.

---

## How to Use the App

1. Open your chart on **TradingView**, MT4, or MT5
2. Screenshot it → upload to **ChatGPT (GPT-4o)** with the analysis prompt
3. Come back to the app, fill in pair / timeframe / session
4. Paste the ChatGPT analysis → click **⚡ Analyse Trade**
5. Review the prediction card → optionally **Save to Journal**
6. After the trade closes, go to **Journal** → log the outcome

---

## Scripts

```bash
npm run dev       # Development server (port 5000)
npm run build     # Production build
npm run start     # Production server (port 5000)
npm run lint      # ESLint
```

---

## Phases

| Phase | Status | Description |
|-------|--------|-------------|
| 1 — MVP | ✅ Complete | Predictor + journal (localStorage) |
| 2 — Accounts | Planned | Auth + PostgreSQL journal + win rate dashboard |
| 3 — Direct upload | Planned | Upload chart image directly, skip ChatGPT step |
# forex
# forex
# forex
