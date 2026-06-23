'use client'
import { useState } from 'react'

const PROMPT = `You are a professional Forex price action analyst. I am going to share a chart screenshot from my Exness trading platform (MT4/MT5 or Exness Terminal). Analyze it in full detail using Smart Money Concepts (SMC) and ICT methodology.

Provide a complete, structured analysis covering EVERY section below. Be as specific as possible with price levels — round numbers are fine if exact levels aren't visible. If something is genuinely unclear or not visible, say so — do not guess or fabricate levels.

---

**1. PAIR & TIMEFRAME**
- What currency pair or instrument is this? (e.g. EURUSD, XAUUSD, GBPJPY)
- What timeframe is shown on the chart?
- What is the approximate current price shown?

---

**2. HIGHER TIMEFRAME TREND (Market Structure)**
- What is the dominant trend direction? (Strong Bullish / Bullish / Ranging / Bearish / Strong Bearish)
- Identify the most recent swing structure:
  → Bullish: Higher Highs (HH) and Higher Lows (HL)
  → Bearish: Lower Highs (LH) and Lower Lows (LL)
- Has there been a recent Break of Structure (BOS)? If so, in which direction and at what approximate price?
- Has there been a Change of Character (CHoCH)? This signals a potential trend reversal — describe if visible.
- Is price currently in an impulsive phase (strong directional move) or a retracement/correction phase?

---

**3. KEY STRUCTURAL LEVELS**
- List the top 2–3 major Resistance levels with approximate prices
- List the top 2–3 major Support levels with approximate prices
- Identify any visible Order Blocks (OB):
  → Bullish OB: Last bearish candle before a strong bullish impulse move (give price zone)
  → Bearish OB: Last bullish candle before a strong bearish impulse move (give price zone)
- Identify any visible Fair Value Gaps (FVG / Imbalances):
  → A 3-candle formation where the wicks of candle 1 and candle 3 do not overlap (give price zone)
- Identify any Equal Highs (EQH) or Equal Lows (EQL) — these are liquidity pools (give approximate price)
- Note the most significant recent swing high and swing low with prices

---

**4. FIBONACCI & PREMIUM/DISCOUNT ZONES**
- What is the current trading range (swing high to swing low)?
- Is price currently in a PREMIUM zone (above the 50% midpoint — favours sells)?
- Or is price in a DISCOUNT zone (below the 50% midpoint — favours buys)?
- Is price near the 50%, 61.8%, or 78.6% Fibonacci retracement level?
- Is price near a Fibonacci extension level (127.2%, 161.8%) that could act as TP?

---

**5. LIQUIDITY & STOP HUNT ANALYSIS**
- Has there been a recent liquidity sweep? (Price briefly spiked through a swing high or low, then reversed sharply)
- If yes: Was it a sweep of Buy-Side Liquidity (above a swing high) or Sell-Side Liquidity (below a swing low)?
- After the sweep, did price show a clear reversal signal? Describe what happened.
- Are there any visible liquidity pools above (equal highs, previous swing highs) or below (equal lows, previous swing lows) current price?

---

**6. CURRENT PRICE CONTEXT**
- Where exactly is price sitting right now relative to the key levels above?
- Is price at a key level, approaching a key level, or floating in open space (mid-range)?
- Has price recently rejected a key level? Describe the rejection if visible.
- Is there any confluence (multiple factors aligning at the same price zone)?

---

**7. INDICATOR READINGS (if visible on chart)**
- RSI: What is the approximate RSI reading? Is it overbought (>70), oversold (<30), or neutral?
- MACD: Is the MACD bullish (above signal, positive histogram) or bearish? Any recent crossover?
- Moving Averages: Are MAs visible? Is price above or below key MAs (20, 50, 200)?
- Bollinger Bands: Is price at the upper/lower band? Is there a squeeze forming?
- Any other indicators visible — describe their current reading.

---

**8. CANDLESTICK & MOMENTUM SIGNALS**
- Describe the last 5 candles: size, direction, and what they suggest
- Is there a recognizable candlestick pattern forming or recently completed?
  (Engulfing, Pin Bar/Hammer/Shooting Star, Doji, Morning Star, Evening Star, Inside Bar, etc.)
- Is the candlestick pattern appearing at a key level? (Much more significant if so)
- Is bullish or bearish momentum increasing or weakening?

---

**9. TRADING SESSION**
- What trading session is this chart in or approaching?
  → Asian Session: 00:00–08:00 GMT (low volatility, range-bound)
  → London Session: 08:00–16:00 GMT (high volatility, trend formation)
  → New York Session: 13:00–21:00 GMT (high volatility, trend continuation or reversal)
  → London–NY Overlap: 13:00–16:00 GMT (highest liquidity)
- Are there any visible session-based patterns? (e.g. Asian range breakout, London killzone manipulation)

---

**10. NEWS & FUNDAMENTAL CONTEXT** (answer only if you know — do not guess)
- Are there any major high-impact news events due soon that could affect this pair?
  (FOMC, NFP, CPI, ECB/BOE/Fed press conferences, GDP releases)
- If unsure, state: "Check an economic calendar before entering this trade."

---

**11. OVERALL DIRECTIONAL BIAS & TRADE SETUP SUMMARY**
- Based purely on structure and key levels, is the chart leaning BULLISH, BEARISH, or NEUTRAL/UNCLEAR?
- Describe the ideal trade setup you see (if any):
  → Direction (BUY or SELL)
  → Ideal entry zone (price range)
  → Suggested Stop Loss level (and why — what structure is it placed beyond?)
  → Suggested Take Profit targets (TP1, TP2, TP3 if applicable)
  → Approximate Risk:Reward ratio
- What conditions would need to be met for a HIGH-CONFIDENCE entry? (e.g. "Wait for a bullish engulfing candle to close above 1.0920")
- Are there any clear reasons NOT to trade this chart right now? List them.

---

Be factual, structured, and specific. This analysis will be fed into an AI trade predictor trained on institutional SMC/ICT strategies, so the quality and detail of your analysis directly affects the prediction accuracy. Quote exact price levels wherever visible. Do not skip any section.`

export default function ChatGPTPrompt() {
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROMPT)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      const el = document.createElement('textarea')
      el.value = PROMPT
      el.style.position = 'fixed'
      el.style.opacity  = '0'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  return (
    <div className="card p-6 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div
              className="flex items-center justify-center w-6 h-6 rounded"
              style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">ChatGPT Analysis Prompt</h3>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Copy → open ChatGPT → upload your Exness chart screenshot → paste this prompt → paste the response into the predictor above
          </p>
        </div>

        <button
          onClick={handleCopy}
          className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
          style={{
            background: copied ? 'rgba(34,197,94,0.15)' : 'rgba(99,102,241,0.15)',
            border:     `1px solid ${copied ? '#22C55E40' : 'rgba(99,102,241,0.4)'}`,
            color:      copied ? '#22C55E' : '#818CF8',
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

      {/* Sections overview badges */}
      <div className="flex flex-wrap gap-1.5">
        {[
          'Pair & Timeframe', 'Market Structure', 'Key Levels', 'Fibonacci',
          'Liquidity', 'Price Context', 'Indicators', 'Candlestick Signals',
          'Session', 'News', 'Bias & Setup'
        ].map((section) => (
          <span
            key={section}
            className="text-xs px-2 py-0.5 rounded-full"
            style={{
              background: 'rgba(99,102,241,0.08)',
              border: '1px solid rgba(99,102,241,0.2)',
              color: 'var(--text-muted)',
            }}
          >
            {section}
          </span>
        ))}
      </div>

      {/* Prompt preview */}
      <div
        className="relative rounded-lg overflow-hidden"
        style={{ border: '1px solid var(--border)' }}
      >
        {/* Terminal bar */}
        <div
          className="sticky top-0 px-4 py-2 flex items-center justify-between gap-2"
          style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)', zIndex: 1 }}
        >
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#EF4444' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#F59E0B' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#22C55E' }} />
            </div>
            <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              ChatGPT prompt — 11 analysis sections
            </span>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs px-2 py-0.5 rounded transition-colors"
            style={{
              color: 'var(--text-muted)',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border)',
            }}
          >
            {expanded ? 'Collapse' : 'Expand'}
          </button>
        </div>

        <pre
          className="px-4 pb-4 pt-3 text-xs leading-relaxed overflow-x-auto overflow-y-auto"
          style={{
            background:    'var(--bg-primary)',
            color:         'var(--text-secondary)',
            fontFamily:    "'JetBrains Mono', 'Consolas', monospace",
            whiteSpace:    'pre-wrap',
            wordBreak:     'break-word',
            maxHeight:     expanded ? '800px' : '260px',
            transition:    'max-height 0.3s ease',
            scrollbarWidth: 'thin',
          }}
        >
          {PROMPT}
        </pre>

        {/* Fade overlay when collapsed */}
        {!expanded && (
          <div
            className="absolute bottom-0 inset-x-0 h-16 pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, transparent, var(--bg-primary))',
            }}
          />
        )}
      </div>

      {/* Workflow hint */}
      <div
        className="flex items-start gap-3 rounded-lg p-3"
        style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)' }}
      >
        <svg className="flex-shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          <span className="font-semibold" style={{ color: '#818CF8' }}>How to use: </span>
          Take a screenshot of your Exness chart → Open ChatGPT (GPT-4o recommended) → Click the image icon to upload → Paste this prompt → Send. Copy the full response and paste it into the <em>Chart Analysis</em> field in the predictor above.
        </p>
      </div>
    </div>
  )
}
