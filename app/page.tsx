'use client'
import { useState } from 'react'
import PredictionCard from '@/components/PredictionCard'
import LoadingSkeleton from '@/components/LoadingSkeleton'
import { Prediction } from '@/lib/types'
import { saveToJournal } from '@/lib/journal'
import { JournalEntry } from '@/lib/types'

const PAIRS = [
  'EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'AUD/USD', 'USD/CAD', 'NZD/USD',
  'EUR/GBP', 'EUR/JPY', 'GBP/JPY', 'AUD/JPY', 'EUR/AUD', 'GBP/AUD',
  'XAU/USD', 'XAG/USD', 'US30', 'NAS100', 'SPX500',
]
const TIMEFRAMES = ['M1', 'M5', 'M15', 'M30', 'H1', 'H4', 'D1', 'W1']
const SESSIONS = ['Asian', 'London', 'New York', 'London/NY Overlap']
const BIASES = ['No Bias', 'Bullish', 'Bearish']

const FIELD_STYLE = {
  background: 'var(--bg-elevated)',
  border: '1px solid var(--border)',
  color: 'var(--text-primary)',
  borderRadius: '8px',
  padding: '0.625rem 0.875rem',
  fontSize: '0.875rem',
  width: '100%',
}

export default function PredictorPage() {
  const [pair, setPair] = useState('')
  const [timeframe, setTimeframe] = useState('')
  const [session, setSession] = useState('')
  const [bias, setBias] = useState('No Bias')
  const [analysis, setAnalysis] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [prediction, setPrediction] = useState<Prediction | null>(null)
  const [saved, setSaved] = useState(false)

  const canSubmit = pair && timeframe && session && analysis.trim().length >= 100 && !loading

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setPrediction(null)
    setSaved(false)

    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pair, timeframe, session, bias, analysis }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Prediction failed. Please try again.')
      }

      setPrediction(data)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.')
    } finally {
      setLoading(false)
    }
  }

  function handleSave() {
    if (!prediction) return
    const entry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      pair,
      timeframe,
      session,
      bias,
      direction: prediction.direction,
      confidence: prediction.confidence,
      entryZone: prediction.entryZone,
      stopLoss: prediction.stopLoss,
      tp1: prediction.tp1,
      tp2: prediction.tp2,
      tp3: prediction.tp3,
      tp1RR: prediction.tp1RR,
      tp2RR: prediction.tp2RR,
      tp3RR: prediction.tp3RR,
      outcome: 'PENDING',
      notes: '',
      prediction,
    }
    saveToJournal(entry)
    setSaved(true)
  }

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="text-center space-y-2 pt-2">
        <h1 className="text-2xl font-bold text-white">
          AI Trade Predictor
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Paste your ChatGPT chart analysis and get a structured trade prediction trained on SMC & ICT strategies
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Currency Pair *
            </label>
            <select value={pair} onChange={(e) => setPair(e.target.value)} style={FIELD_STYLE} required>
              <option value="">Select pair</option>
              {PAIRS.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Timeframe *
            </label>
            <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)} style={FIELD_STYLE} required>
              <option value="">Select TF</option>
              {TIMEFRAMES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Session *
            </label>
            <select value={session} onChange={(e) => setSession(e.target.value)} style={FIELD_STYLE} required>
              <option value="">Select session</option>
              {SESSIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Your Bias
            </label>
            <select value={bias} onChange={(e) => setBias(e.target.value)} style={FIELD_STYLE}>
              {BIASES.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Paste ChatGPT Chart Analysis *
            </label>
            <span
              className="text-xs"
              style={{ color: analysis.length < 100 ? '#EF4444' : 'var(--text-muted)' }}
            >
              {analysis.length} / 100 min chars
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
              border: `1px solid ${analysis.length >= 100 ? 'var(--border)' : 'var(--border)'}`,
              color: 'var(--text-primary)',
            }}
            onFocus={(e) => { e.target.style.borderColor = '#3B82F6' }}
            onBlur={(e) => { e.target.style.borderColor = 'var(--border)' }}
          />
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Go to ChatGPT → upload your chart screenshot → use the analysis prompt from the workflow guide → paste the result here
          </p>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all"
          style={{
            background: canSubmit
              ? 'linear-gradient(135deg, #22C55E, #16A34A)'
              : 'var(--bg-elevated)',
            color: canSubmit ? '#000' : 'var(--text-muted)',
            cursor: canSubmit ? 'pointer' : 'not-allowed',
            border: `1px solid ${canSubmit ? 'transparent' : 'var(--border)'}`,
          }}
        >
          {loading ? '⏳ Analysing...' : '⚡ Analyse Trade'}
        </button>

        {!canSubmit && !loading && (
          <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
            {!pair || !timeframe || !session
              ? 'Select pair, timeframe, and session to continue'
              : analysis.length < 100
              ? `Add ${100 - analysis.length} more characters to your analysis`
              : ''}
          </p>
        )}
      </form>

      {/* Error */}
      {error && (
        <div
          className="rounded-xl p-4 text-sm"
          style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#FCA5A5' }}
        >
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Loading skeleton */}
      {loading && <LoadingSkeleton />}

      {/* Prediction result */}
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
        </div>
      )}

      {/* How it works — shown when no prediction yet */}
      {!prediction && !loading && (
        <div className="card p-6 space-y-4">
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
            How to use the Forex AI Predictor
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { step: '1', title: 'Open your chart', desc: 'Take a screenshot of your setup on TradingView, MT4, or MT5' },
              { step: '2', title: 'Get ChatGPT analysis', desc: 'Upload screenshot to ChatGPT (GPT-4o) with the analysis prompt' },
              { step: '3', title: 'Fill in context', desc: 'Select pair, timeframe, session and optionally your own bias' },
              { step: '4', title: 'Get your prediction', desc: 'Paste the analysis and click Analyse Trade for a structured recommendation' },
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
      )}
    </div>
  )
}
