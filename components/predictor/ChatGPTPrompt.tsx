'use client'
import { useState } from 'react'

const PROMPT = `You are a professional Forex price action analyst. I am going to share a chart screenshot from my Exness trading platform (MT4/MT5 or Exness Terminal). Analyze it in full detail using Smart Money Concepts (SMC) and ICT methodology.

Provide a complete, structured analysis covering EVERY section below. Be as specific as possible with price levels — round numbers are fine if exact levels aren't visible. If something is genuinely unclear or not visible, say so — do not guess or fabricate levels.

─────────────────────────────────────────
 SECTION 1 — PAIR & TIMEFRAME
─────────────────────────────────────────
• What currency pair or instrument is this? (e.g. EURUSD, XAUUSD, GBPJPY)
• What timeframe is shown on the chart?
• What is the approximate current price shown?

─────────────────────────────────────────
 SECTION 2 — HIGHER TIMEFRAME TREND (Market Structure)
─────────────────────────────────────────
• What is the dominant trend direction? (Strong Bullish / Bullish / Ranging / Bearish / Strong Bearish)
• Identify the most recent swing structure:
  → Bullish: Higher Highs (HH) and Higher Lows (HL)
  → Bearish: Lower Highs (LH) and Lower Lows (LL)
• Has there been a recent Break of Structure (BOS)? If so, in which direction and at what approximate price?
• Has there been a Change of Character (CHoCH)? This signals a potential trend reversal — describe if visible.
• Is price currently in an impulsive phase or a retracement/correction phase?

─────────────────────────────────────────
 SECTION 3 — KEY STRUCTURAL LEVELS
─────────────────────────────────────────
• List the top 2–3 major Resistance levels with approximate prices
• List the top 2–3 major Support levels with approximate prices
• Identify any visible Order Blocks (OB):
  → Bullish OB: Last bearish candle before a strong bullish impulse move (give price zone)
  → Bearish OB: Last bullish candle before a strong bearish impulse move (give price zone)
• Identify any visible Fair Value Gaps (FVG / Imbalances):
  → A 3-candle formation where wicks of candle 1 and candle 3 do not overlap (give price zone)
• Identify any Equal Highs (EQH) or Equal Lows (EQL) — these are liquidity pools (give approximate price)
• Note the most significant recent swing high and swing low with prices

─────────────────────────────────────────
 SECTION 4 — FIBONACCI & PREMIUM/DISCOUNT ZONES
─────────────────────────────────────────
• What is the current trading range (swing high to swing low)?
• Is price currently in a PREMIUM zone (above 50% midpoint — favours sells)?
• Or is price in a DISCOUNT zone (below 50% midpoint — favours buys)?
• Is price near the 50%, 61.8%, or 78.6% Fibonacci retracement level?
• Is price near a Fibonacci extension level (127.2%, 161.8%) that could act as a TP?

─────────────────────────────────────────
 SECTION 5 — LIQUIDITY & STOP HUNT ANALYSIS
─────────────────────────────────────────
• Has there been a recent liquidity sweep? (Price briefly spiked through a swing high/low, then reversed sharply)
• If yes: Was it a sweep of Buy-Side Liquidity (above a swing high) or Sell-Side Liquidity (below a swing low)?
• After the sweep, did price show a clear reversal signal? Describe what happened.
• Are there any visible liquidity pools above or below current price?

─────────────────────────────────────────
 SECTION 6 — CURRENT PRICE CONTEXT
─────────────────────────────────────────
• Where exactly is price sitting relative to the key levels above?
• Is price at a key level, approaching one, or floating mid-range?
• Has price recently rejected a key level? Describe the rejection if visible.
• Is there any confluence (multiple factors aligning at the same price zone)?

─────────────────────────────────────────
 SECTION 7 — INDICATOR READINGS (if visible)
─────────────────────────────────────────
• RSI: Approximate reading? Overbought (>70), oversold (<30), or neutral?
• MACD: Bullish or bearish? Any recent crossover?
• Moving Averages: Is price above or below key MAs (20, 50, 200)?
• Bollinger Bands: Price at upper/lower band? Squeeze forming?
• Any other indicators — describe their current reading.

─────────────────────────────────────────
 SECTION 8 — CANDLESTICK & MOMENTUM SIGNALS
─────────────────────────────────────────
• Describe the last 5 candles: size, direction, and what they suggest
• Is there a recognizable candlestick pattern forming or recently completed?
  (Engulfing, Pin Bar/Hammer/Shooting Star, Doji, Morning Star, Evening Star, Inside Bar, etc.)
• Is the candlestick pattern appearing at a key level? (Much more significant if so)
• Is bullish or bearish momentum increasing or weakening?

─────────────────────────────────────────
 SECTION 9 — TRADING SESSION
─────────────────────────────────────────
• What trading session is this chart in or approaching?
  → Asian Session:    00:00–08:00 GMT (low volatility, range-bound)
  → London Session:   08:00–16:00 GMT (high volatility, trend formation)
  → New York Session: 13:00–21:00 GMT (high volatility, trend continuation/reversal)
  → London–NY Overlap: 13:00–16:00 GMT (highest liquidity)
• Are there any visible session-based patterns? (Asian range breakout, London killzone manipulation)

─────────────────────────────────────────
 SECTION 10 — NEWS & FUNDAMENTAL CONTEXT
─────────────────────────────────────────
• Are there any major high-impact news events due soon that could affect this pair?
  (FOMC, NFP, CPI, ECB/BOE/Fed press conferences, GDP releases)
• If unsure, state: "Check an economic calendar before entering this trade."

─────────────────────────────────────────
 SECTION 11 — DIRECTIONAL BIAS & TRADE SETUP SUMMARY
─────────────────────────────────────────
• Based purely on structure and key levels, is the chart leaning BULLISH, BEARISH, or NEUTRAL/UNCLEAR?
• Describe the ideal trade setup you see (if any):
  → Direction (BUY or SELL)
  → Ideal entry zone (price range)
  → Suggested Stop Loss level (and why — what structure is it placed beyond?)
  → Suggested Take Profit targets (TP1, TP2, TP3 if applicable)
  → Approximate Risk:Reward ratio
• What conditions must be met for a HIGH-CONFIDENCE entry?
  (e.g. "Wait for a bullish engulfing candle to close above 1.0920")
• Are there any clear reasons NOT to trade this chart right now? List them.

─────────────────────────────────────────

Be factual, structured, and specific. This analysis will be fed into an AI trade predictor trained on institutional SMC/ICT strategies — the quality of your analysis directly affects the prediction accuracy. Quote exact price levels wherever visible. Do not skip any section.`

const SECTIONS = [
  '1 · Pair & Timeframe',
  '2 · Market Structure',
  '3 · Key Levels',
  '4 · Fibonacci',
  '5 · Liquidity',
  '6 · Price Context',
  '7 · Indicators',
  '8 · Candlestick Signals',
  '9 · Session',
  '10 · News',
  '11 · Bias & Setup',
]

export default function ChatGPTPrompt() {
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROMPT)
    } catch {
      const el = document.createElement('textarea')
      el.value = PROMPT
      el.style.cssText = 'position:fixed;opacity:0'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 3000)
  }

  return (
    <div className="card overflow-hidden">
      {/* ── Top colour bar ── */}
      <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #6366F1, #8B5CF6)' }} />

      <div className="p-6 space-y-5">
        {/* ── Header row ── */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div className="space-y-0.5">
              <h3 className="font-semibold text-white">ChatGPT Analysis Prompt</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Upload your Exness chart to ChatGPT (GPT-4o) → paste this prompt → paste the response into the predictor
              </p>
            </div>
          </div>

          {/* Big copy button */}
          <button
            onClick={handleCopy}
            className="flex-shrink-0 flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{
              background:  copied
                ? 'linear-gradient(135deg, #16A34A, #15803D)'
                : 'linear-gradient(135deg, #6366F1, #7C3AED)',
              color:  '#fff',
              boxShadow: copied
                ? '0 0 0 3px rgba(34,197,94,0.25)'
                : '0 0 0 3px rgba(99,102,241,0.25)',
              minWidth: '140px',
              justifyContent: 'center',
            }}
          >
            {copied ? (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy Prompt
              </>
            )}
          </button>
        </div>

        {/* ── Section badges ── */}
        <div className="flex flex-wrap gap-1.5">
          {SECTIONS.map((s) => (
            <span
              key={s}
              className="text-xs px-2.5 py-1 rounded-full font-medium"
              style={{
                background: 'rgba(99,102,241,0.1)',
                border: '1px solid rgba(99,102,241,0.25)',
                color: '#A5B4FC',
              }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* ── Prompt block ── */}
        <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
          {/* Terminal header */}
          <div
            className="flex items-center justify-between px-4 py-2.5"
            style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)' }}
          >
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ background: '#EF4444' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#F59E0B' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#22C55E' }} />
              </div>
              <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                chatgpt_prompt.txt · 11 sections
              </span>
            </div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 text-xs px-3 py-1 rounded-lg transition-colors"
              style={{
                color: 'var(--text-muted)',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border)',
              }}
            >
              <svg
                width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
              {expanded ? 'Collapse' : 'Expand all'}
            </button>
          </div>

          {/* Prompt text */}
          <div className="relative">
            <pre
              className="px-5 py-4 text-xs leading-relaxed overflow-y-auto"
              style={{
                background:    'var(--bg-primary)',
                color:         '#CBD5E1',
                fontFamily:    "'JetBrains Mono', 'Consolas', monospace",
                whiteSpace:    'pre-wrap',
                wordBreak:     'break-word',
                maxHeight:     expanded ? '1000px' : '280px',
                transition:    'max-height 0.35s ease',
                scrollbarWidth: 'thin',
              }}
            >
              {PROMPT}
            </pre>

            {!expanded && (
              <div
                className="absolute bottom-0 inset-x-0 h-20 flex items-end justify-center pb-3 pointer-events-none"
                style={{ background: 'linear-gradient(to bottom, transparent, var(--bg-primary))' }}
              />
            )}

            {/* Floating copy inside box */}
            {!expanded && (
              <div className="absolute bottom-3 inset-x-0 flex justify-center pointer-events-none">
                <button
                  onClick={handleCopy}
                  className="pointer-events-auto flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all"
                  style={{
                    background: copied ? 'rgba(34,197,94,0.2)' : 'rgba(99,102,241,0.2)',
                    border: `1px solid ${copied ? 'rgba(34,197,94,0.4)' : 'rgba(99,102,241,0.4)'}`,
                    color: copied ? '#4ADE80' : '#A5B4FC',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {copied ? '✓ Copied to clipboard' : '↑ Scroll or click to copy'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ── Workflow hint ── */}
        <div
          className="flex items-center gap-3 rounded-xl px-4 py-3"
          style={{ background: 'rgba(99,102,241,0.07)', border: '1px solid rgba(99,102,241,0.2)' }}
        >
          <span className="text-base flex-shrink-0">💡</span>
          <p className="text-xs leading-relaxed" style={{ color: '#A5B4FC' }}>
            <strong>Tip:</strong> Use <strong>GPT-4o</strong> with image upload for the most accurate chart analysis. The more detail ChatGPT provides, the better the AI prediction.
          </p>
        </div>
      </div>
    </div>
  )
}
