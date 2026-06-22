import { NextRequest, NextResponse } from 'next/server'
import Groq from 'groq-sdk'
import { buildSystemPrompt } from '@/lib/systemPrompt'
import { isValidPrediction, Prediction } from '@/lib/types'
import { sanitizeInput } from '@/lib/utils'
import { AI_MODELS, AI_CONFIG, MIN_ANALYSIS_SERVER_CHARS } from '@/lib/constants'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Strips markdown code fences that some models wrap around JSON output
 * despite explicit instructions not to. Handles ```json … ``` and ``` … ```.
 */
function stripCodeFences(text: string): string {
  return text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```\s*$/, '')
    .trim()
}

/**
 * Sends a prediction request to the given Groq model and validates the response.
 * Does NOT use response_format — Llama 4 models do not support json_object mode.
 * Relies on system prompt instructions + fence-stripping for reliable JSON output.
 */
async function runPrediction(
  model: string,
  systemPrompt: string,
  userMessage: string,
): Promise<Prediction> {
  const completion = await groq.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user',   content: userMessage },
    ],
    temperature: AI_CONFIG.temperature,
    max_tokens:  AI_CONFIG.maxTokens,
  })

  const raw = completion.choices[0]?.message?.content
  if (!raw) throw new Error('Empty response from AI model')

  const cleaned = stripCodeFences(raw)

  let parsed: unknown
  try {
    parsed = JSON.parse(cleaned)
  } catch {
    throw new Error('AI returned malformed JSON — cannot parse response')
  }

  if (!isValidPrediction(parsed)) {
    throw new Error('AI returned an incomplete prediction structure — required fields missing')
  }

  return parsed
}

// ─── Request handler ──────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: 'GROQ_API_KEY is not configured. Please add it in the Secrets tab.' },
        { status: 500 },
      )
    }

    const { pair, timeframe, session, bias, analysis } = await req.json()

    if (!pair || !timeframe || !session || !analysis) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    const cleanAnalysis = sanitizeInput(analysis)
    if (cleanAnalysis.length < MIN_ANALYSIS_SERVER_CHARS) {
      return NextResponse.json({ error: 'Analysis text is too short.' }, { status: 400 })
    }

    const systemPrompt = buildSystemPrompt()
    const userMessage  = `
TRADE CONTEXT:
- Currency Pair: ${pair}
- Timeframe: ${timeframe}
- Session: ${session}
- Trader's Directional Bias: ${bias}

CHART ANALYSIS FROM CHATGPT:
${cleanAnalysis}

Please analyse this setup thoroughly using your knowledge base and return a structured JSON prediction.
`.trim()

    // Try primary model, fall back to secondary on any failure.
    try {
      const prediction = await runPrediction(AI_MODELS.primary, systemPrompt, userMessage)
      return NextResponse.json(prediction)
    } catch (primaryErr) {
      console.error('[predict] Primary model failed, trying fallback:', primaryErr)
      try {
        const prediction = await runPrediction(AI_MODELS.fallback, systemPrompt, userMessage)
        return NextResponse.json(prediction)
      } catch (fallbackErr) {
        console.error('[predict] Fallback model also failed:', fallbackErr)
        const detail = fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr)
        return NextResponse.json(
          { error: `Prediction failed: ${detail}. Please try again.` },
          { status: 502 },
        )
      }
    }
  } catch (err: unknown) {
    console.error('[predict] Unexpected error:', err)
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
