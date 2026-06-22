---
name: Groq model availability
description: Which Groq models are currently active vs decommissioned, and what to use for this app
---

# Groq model availability (checked June 2026)

**Active models confirmed:**
- `meta-llama/llama-4-maverick-17b-128e-instruct` — 17B active params, 128 experts, 400B total, 128K context; supports JSON mode. Best general-purpose choice.
- `meta-llama/llama-4-scout-17b-16e-instruct` — 460+ tok/s, multimodal, 128K context.
- `llama-3.1-8b-instant` — fast, 128K context, JSON mode confirmed.
- `qwen/qwen3-32b` — chain-of-thought reasoning.
- `groq/compound-beta` — agentic (built-in web search + code execution).

**Decommissioned (do NOT use):**
- `llama-3.3-70b-versatile` — code: model_decommissioned
- `mixtral-8x7b-32768` — code: model_decommissioned
- `llama3-70b-8192` — decommissioned
- `llama3-8b-8192` — decommissioned
- `llama-3.1-70b-versatile` — decommissioned
- `deepseek-r1-distill-llama-70b` — decommissioned

**Current app config (lib/constants.ts):**
- Primary: `meta-llama/llama-4-maverick-17b-128e-instruct`
- Fallback: `llama-3.1-8b-instant`

**Why:** When both original models (llama-3.3-70b-versatile + mixtral-8x7b-32768) were decommissioned simultaneously, the API returned `model_decommissioned` for both, causing the 502 "AI prediction failed after retry" error. Always verify Groq models at https://console.groq.com/docs/models.

**How to apply:** Any time a Groq model returns `model_decommissioned`, replace it with an active model from the list above. Llama 4 Maverick is the current top-tier choice for quality; llama-3.1-8b-instant for reliable fast fallback.
