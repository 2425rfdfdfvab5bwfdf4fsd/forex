# AI Training Plan — Forex AI Predictor

## How the AI Gets Its Knowledge

This app does NOT use a traditional ML model trained from scratch.
Instead, it uses a **large language model (LLM)** like Groq/Llama or GPT-4
and gives it deep Forex knowledge through a carefully crafted **system prompt**.

Think of it like hiring a trader and briefing them with all your course notes
before they give you advice — that briefing IS the "training."

---

## System Prompt Structure

The system prompt sent to the AI on every request is built from these sections:

### Section 1 — Role Definition
```
You are an expert Forex trading analyst trained in professional trading strategies.
You analyze chart data and provide precise, actionable trade predictions.
You think like a professional prop-firm trader — disciplined, structured, and risk-aware.
```

### Section 2 — Trading Philosophy
Injected from: `training-data/course-notes.md`
- Trend following rules
- Structure-based trading (HH/HL, LH/LL)
- Key level identification
- Entry confirmation techniques
- Session-based setups

### Section 3 — Chart Patterns Reference
Injected from: `training-data/patterns.md`
- Candlestick patterns and what they signal
- Chart patterns (head & shoulders, double top/bottom, triangles, flags)
- How to weight each pattern in context

### Section 4 — Risk Management Rules
Injected from: `training-data/risk-management.md`
- 1–2% risk per trade rule
- Minimum R:R ratio requirements
- How to set SL and TP levels
- Partial close and break-even strategy

### Section 5 — Output Format Instructions
```
Always respond in this exact format:
- Direction (BUY/SELL/NO TRADE)
- Entry Zone
- Stop Loss
- TP1, TP2, TP3
- Confidence (LOW/MEDIUM/HIGH)
- Reasoning (bullet points)
- Risk Management notes
If the chart analysis does not provide enough information for a confident prediction,
output "NO TRADE" and explain what is missing.
```

---

## Trading Courses to Incorporate

Add notes from your trading courses to `training-data/course-notes.md`. Examples:

| Course / Source          | Key Concepts to Include              |
|--------------------------|--------------------------------------|
| Smart Money Concepts     | Order blocks, FVG, liquidity sweeps  |
| ICT (Inner Circle Trader)| Killzones, PD arrays, market maker model |
| Price Action Trading     | Structure, S/R, pattern confirmation |
| Wyckoff Method           | Accumulation/distribution phases     |
| Risk Management          | Position sizing, R:R, scaling in/out |

---

## How to Update the AI's Knowledge

1. Open `training-data/course-notes.md`
2. Add new concepts, rules, or strategies you've learned
3. The AI will automatically use the updated knowledge on the next prediction
   (no retraining required — just update the text and redeploy)

---

## Prompt Engineering Tips

- Be specific: Instead of "look for good setups," write "enter only when price 
  retests a broken structure level AND a confirmation candle closes above/below it"
- Add examples: Include 2–3 example trade scenarios in the system prompt 
  so the AI learns the exact output style you want
- Constraint the AI: Tell it explicitly when NOT to give a prediction 
  (e.g., "if confluence is weak or conflicting, output NO TRADE")
- Iterate: Test the prompt with real chart analyses and refine based on output quality
