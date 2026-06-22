import { NextRequest, NextResponse } from 'next/server'
import Groq from 'groq-sdk'
import { buildSystemPrompt } from '@/lib/systemPrompt'
import { Prediction } from '@/lib/types'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

function sanitizeInput(text: string): string {
  return text
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, 8000)
}

function validatePrediction(data: unknown): data is Prediction {
  if (typeof data !== 'object' || data === null) return false
  const d = data as Record<string, unknown>
  return (
    ['BUY', 'SELL', 'NO TRADE'].includes(d.direction as string) &&
    ['HIGH', 'MEDIUM', 'LOW'].includes(d.confidence as string) &&
    typeof d.entryZone === 'string' &&
    typeof d.stopLoss === 'string' &&
    Array.isArray(d.confluenceFactors) &&
    Array.isArray(d.reasoning) &&
    Array.isArray(d.riskManagement)
  )
}

async function runPrediction(systemPrompt: string, userMessage: string): Promise<Prediction> {
  const completion = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage },
    ],
    temperature: 0.3,
    max_tokens: 1500,
    response_format: { type: 'json_object' },
  })

  const content = completion.choices[0]?.message?.content
  if (!content) throw new Error('Empty response from AI model')

  const parsed = JSON.parse(content)
  if (!validatePrediction(parsed)) {
    throw new Error('AI returned an invalid prediction format')
  }

  return parsed as Prediction
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: 'GROQ_API_KEY is not configured. Please add it in the Secrets tab.' },
        { status: 500 }
      )
    }

    const body = await req.json()
    const { pair, timeframe, session, bias, analysis } = body

    if (!pair || !timeframe || !session || !analysis) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    const cleanAnalysis = sanitizeInput(analysis)
    if (cleanAnalysis.length < 50) {
      return NextResponse.json({ error: 'Analysis text is too short.' }, { status: 400 })
    }

    const systemPrompt = buildSystemPrompt()
    const userMessage = `
TRADE CONTEXT:
- Currency Pair: ${pair}
- Timeframe: ${timeframe}
- Session: ${session}
- Trader's Directional Bias: ${bias}

CHART ANALYSIS FROM CHARTGPT:
${cleanAnalysis}

Please analyse this setup thoroughly using your knowledge base and return a structured JSON prediction.
`.trim()

    let prediction: Prediction
    try {
      prediction = await runPrediction(systemPrompt, userMessage)
    } catch (firstErr) {
      console.error('Primary model failed:', firstErr)
      try {
        const retryCompletion = await groq.chat.completions.create({
          model: 'mixtral-8x7b-32768',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userMessage },
          ],
          temperature: 0.3,
          max_tokens: 1500,
          response_format: { type: 'json_object' },
        })
        const retryContent = retryCompletion.choices[0]?.message?.content
        if (!retryContent) throw new Error('Empty retry response')
        const retryParsed = JSON.parse(retryContent)
        if (!validatePrediction(retryParsed)) throw new Error('Invalid retry response format')
        prediction = retryParsed as Prediction
      } catch (retryErr) {
        console.error('Retry model also failed:', retryErr)
        return NextResponse.json(
          { error: 'AI prediction failed after retry. Please check your API key and try again.' },
          { status: 502 }
        )
      }
    }

    return NextResponse.json(prediction)
  } catch (err: unknown) {
    console.error('Predict API error:', err)
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
