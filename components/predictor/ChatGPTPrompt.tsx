'use client'
import { useState } from 'react'

const PROMPT = `Analyze this Forex chart image as a professional price action trader. 
Provide a detailed structured analysis covering ALL of the following sections. 
Be specific with price levels wherever possible.

---

**PAIR & TIMEFRAME**
- What pair is this? What timeframe is shown?

---

**HIGHER TIMEFRAME TREND (External Structure)**
- What is the overall trend direction? (Bullish / Bearish / Ranging)
- Identify the most recent Higher Highs (HH), Higher Lows (HL) OR Lower Highs (LH), Lower Lows (LL)
- Has there been a recent Break of Structure (BOS) or Change of Character (CHoCH)?
- Is price in an uptrend, downtrend, or consolidation?

---

**KEY LEVELS**
- Identify major Support and Resistance levels with approximate prices
- Are there any Order Blocks visible? (Last bearish candle before a bullish impulse, or last bullish candle before a bearish impulse) — give price zones
- Are there any Fair Value Gaps (FVGs / imbalances) visible? (3-candle gaps) — give price zones
- Are there any Equal Highs or Equal Lows (liquidity pools) visible? — give price levels
- What are the most significant recent swing highs and swing lows?

---

**CURRENT PRICE CONTEXT**
- Where is price currently sitting relative to the key levels?
- Is price in a DISCOUNT zone (below the 50% midpoint of the current range) or PREMIUM zone (above it)?
- Is price at a key level or floating mid-range?
- Has there been a recent liquidity sweep (price briefly spiked through a swing high or low then reversed)?

---

**MOMENTUM AND CANDLESTICK SIGNALS**
- Describe the most recent 3–5 candles. Are they bullish, bearish, or indecisive?
- Is there a recognizable candlestick pattern? (Engulfing, Pin Bar, Doji, Morning Star, etc.) — be specific
- Is momentum increasing or decreasing in the trend direction?

---

**TRADING SESSION**
- What trading session does this chart appear to be in or approaching? (Asian / London / New York)

---

**OVERALL DIRECTIONAL BIAS**
- Based purely on the structure and key levels visible, is the chart leaning BULLISH, BEARISH, or NEUTRAL?
- What would need to happen for a HIGH-CONFIDENCE trade entry in either direction?
- Are there any clear reasons NOT to trade this chart right now?

---

Be factual and specific. Quote price levels where visible. If something is unclear or not visible on the chart, say so — do not guess.`

export default function ChatGPTPrompt() {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROMPT)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for browsers that block clipboard API
      const el = document.createElement('textarea')
      el.value = PROMPT
      el.style.position = 'fixed'
      el.style.opacity  = '0'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="card p-6 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-white">ChatGPT Analysis Prompt</h3>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Copy this prompt → open ChatGPT → upload your chart screenshot → paste the prompt → paste ChatGPT&apos;s response above
          </p>
        </div>

        <button
          onClick={handleCopy}
          className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
          style={{
            background: copied ? 'rgba(34,197,94,0.15)' : 'var(--bg-elevated)',
            border:     `1px solid ${copied ? '#22C55E40' : 'var(--border)'}`,
            color:      copied ? '#22C55E' : 'var(--text-primary)',
          }}
        >
          {copied ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy Prompt
            </>
          )}
        </button>
      </div>

      {/* Prompt text */}
      <div
        className="relative rounded-lg overflow-hidden"
        style={{ border: '1px solid var(--border)' }}
      >
        <div
          className="absolute inset-x-0 top-0 px-4 py-2 flex items-center gap-2"
          style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)' }}
        >
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#EF4444' }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#F59E0B' }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#22C55E' }} />
          </div>
          <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            ChatGPT prompt
          </span>
        </div>

        <pre
          className="pt-10 px-4 pb-4 text-xs leading-relaxed overflow-x-auto overflow-y-auto"
          style={{
            background:    'var(--bg-primary)',
            color:         'var(--text-secondary)',
            fontFamily:    "'JetBrains Mono', 'Consolas', monospace",
            whiteSpace:    'pre-wrap',
            wordBreak:     'break-word',
            maxHeight:     '320px',
            scrollbarWidth: 'thin',
          }}
        >
          {PROMPT}
        </pre>
      </div>
    </div>
  )
}
