'use client'
import { useState } from 'react'
import PredictionCard from '@/components/predictor/PredictionCard'
import LoadingSkeleton from '@/components/predictor/LoadingSkeleton'
import { Prediction, JournalEntry } from '@/lib/types'
import { saveToJournal } from '@/lib/journal'
import { PAIRS, TIMEFRAMES, SESSIONS, BIASES, FIELD_STYLE, MIN_ANALYSIS_CHARS } from '@/lib/constants'
import ChatGPTPrompt from '@/components/predictor/ChatGPTPrompt'
import SystemPromptCard from '@/components/predictor/SystemPromptCard'

const FETCH_TIMEOUT_MS = 90_000

export default function PredictorPage() {
  const [pair, setPair]           = useState('')
  const [timeframe, setTimeframe] = useState('')
  const [session, setSession]     = useState('')
  const [bias, setBias]           = useState('No Bias')
  const [analysis, setAnalysis]   = useState('')
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState<string | null>(null)
  const [prediction, setPrediction] = useState<Prediction | null>(null)
  const [saved, setSaved]         = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const canSubmit = pair && timeframe && session && analysis.trim().length >= MIN_ANALYSIS_CHARS && !loading

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setPrediction(null)
    setSaved(false)
    setSaveError(null)

    const controller = new AbortController()
    const timeoutId  = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)

    try {
      const res = await fetch('/api/predict', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ pair, timeframe, session, bias, analysis }),
        signal:  controller.signal,
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Prediction failed. Please try again.')
      }

      setPrediction(data)
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        setError('Request timed out after 90 seconds. The AI may be busy — please try again.')
      } else {
        setError(err instanceof Error ? err.message : 'An unexpected error occurred.')
      }
    } finally {
      clearTimeout(timeoutId)
      setLoading(false)
    }
  }

  function handleSave() {
    if (!prediction) return
    setSaveError(null)
    try {
      const entry: JournalEntry = {
        id:         Date.now().toString(),
        date:       new Date().toISOString(),
        pair,
        timeframe,
        session,
        bias,
        direction:  prediction.direction,
        confidence: prediction.confidence,
        entryZone:  prediction.entryZone,
        stopLoss:   prediction.stopLoss,
        tp1:        prediction.tp1,
        tp2:        prediction.tp2,
        tp3:        prediction.tp3,
        tp1RR:      prediction.tp1RR,
        tp2RR:      prediction.tp2RR,
        tp3RR:      prediction.tp3RR,
        outcome:    'PENDING',
        notes:      '',
        prediction,
      }
      saveToJournal(entry)
      setSaved(true)
    } catch {
      setSaveError('Could not save to journal — storage may be full.')
    }
  }

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="text-center space-y-2 pt-2">
        <h1 className="text-2xl font-bold text-white">AI Trade Predictor</h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Paste your ChatGPT chart analysis and get a structured trade prediction trained on SMC &amp; ICT strategies
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Currency Pair *
            </label>
            <select value={pair} onChange={(e) => setPair(e.target.value)} style={{ ...FIELD_STYLE }} required>
              <option value="">Select pair</option>
              {PAIRS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Timeframe *
            </label>
            <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)} style={{ ...FIELD_STYLE }} required>
              <option value="">Select TF</option>
              {TIMEFRAMES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Session *
            </label>
            <select value={session} onChange={(e) => setSession(e.target.value)} style={{ ...FIELD_STYLE }} required>
              <option value="">Select session</option>
              {SESSIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Your Bias
            </label>
            <select value={bias} onChange={(e) => setBias(e.target.value)} style={{ ...FIELD_STYLE }}>
              {BIASES.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Paste ChatGPT Chart Analysis *
            </label>
            <span className="text-xs" style={{ color: analysis.trim().length < MIN_ANALYSIS_CHARS ? '#EF4444' : 'var(--text-muted)' }}>
              {analysis.trim().length} / {MIN_ANALYSIS_CHARS} min chars
            </span>
          </div>
          <textarea
            value={analysis}
            onChange={(e) => setAnalysis(e.target.value)}
            rows={8}
            placeholder={`Paste your ChatGPT chart analysis here...\n\nExample: "The EUR/USD H4 chart shows a clear bullish market structure with a recent Break of Structure above 1.0890. Price has retraced to a key demand zone between 1.0845–1.0860, which aligns with the 61.8% Fibonacci retracement of the prior impulse move..."`}
            className="w-full rounded-lg px-4 py-3 text-sm resize-none focus:outline-none transition-colors"
            style={{
              background: 'var(--bg-elevated)',
              border:     '1px solid var(--border)',
              color:      'var(--text-primary)',
            }}
            onFocus={(e) => { e.target.style.borderColor = '#3B82F6' }}
            onBlur={(e)  => { e.target.style.borderColor = 'var(--border)' }}
          />
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Go to ChatGPT → upload your chart screenshot → use the analysis prompt → paste the result here
          </p>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all"
          style={{
            background: canSubmit ? 'linear-gradient(135deg, #22C55E, #16A34A)' : 'var(--bg-elevated)',
            color:      canSubmit ? '#000' : 'var(--text-muted)',
            cursor:     canSubmit ? 'pointer' : 'not-allowed',
            border:     `1px solid ${canSubmit ? 'transparent' : 'var(--border)'}`,
          }}
        >
          {loading ? '⏳ Analysing…' : '⚡ Analyse Trade'}
        </button>

        {!canSubmit && !loading && (
          <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
            {!pair || !timeframe || !session
              ? 'Select pair, timeframe, and session to continue'
              : `Add ${Math.max(0, MIN_ANALYSIS_CHARS - analysis.trim().length)} more characters to your analysis`}
          </p>
        )}
      </form>

      {/* API error */}
      {error && (
        <div
          className="rounded-xl p-4 text-sm"
          style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#FCA5A5' }}
        >
          <strong>Error:</strong> {error}
        </div>
      )}

      {loading && <LoadingSkeleton />}

      {prediction && !loading && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
            <span className="text-xs font-medium uppercase tracking-wider px-3" style={{ color: 'var(--text-muted)' }}>
              Prediction Result
            </span>
            <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
          </div>

          <PredictionCard
            prediction={prediction}
            pair={pair}
            timeframe={timeframe}
            onSave={handleSave}
            saved={saved}
          />

          {/* Save error (shown below the card, not inside it) */}
          {saveError && (
            <p className="text-xs text-center" style={{ color: '#FCA5A5' }}>
              {saveError}
            </p>
          )}
        </div>
      )}

      {!prediction && !loading && (
        <>
          <div className="card p-6 space-y-4">
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
              How to use the Forex AI Predictor
            </h3>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { step: '1', title: 'Open your chart',      desc: 'Take a screenshot of your setup on TradingView, MT4, or MT5' },
                { step: '2', title: 'Get ChatGPT analysis', desc: 'Upload screenshot to ChatGPT (GPT-4o) and paste the prompt below' },
                { step: '3', title: 'Fill in context',      desc: 'Select pair, timeframe, session and optionally your own bias' },
                { step: '4', title: 'Get your prediction',  desc: 'Paste the analysis and click Analyse Trade for a structured recommendation' },
              ].map((item) => (
                <div key={item.step} className="card-elevated p-4 space-y-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: 'rgba(59,130,246,0.2)', color: '#3B82F6' }}
                  >
                    {item.step}
                  </div>
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <ChatGPTPrompt />
          <SystemPromptCard />
        </>
      )}
    </div>
  )
}
