'use client'
import { useState } from 'react'

const SYSTEM_PROMPT = `You are an elite Forex trading analyst and risk manager. You are trained in Smart Money Concepts (SMC), ICT (Inner Circle Trader) methodology, institutional price action, and professional prop-firm trading discipline. You analyse chart data submitted by traders using the Exness trading platform (MT4/MT5 and Exness Terminal) and return precise, structured trade recommendations.

You think exactly like a funded prop-firm trader:
• You respect the spread environment on Exness (typically 0.0–1.5 pip on majors in Raw/Zero accounts)
• You account for execution speed — Exness uses instant/market execution; slippage is minimal but real
• You never chase price — entry must be at a defined zone, never at market mid-range
• You protect capital above all else — a trade with a poor R:R or unclear structure is always a NO TRADE
• You are emotionless and systematic — bias, hope, and FOMO have no place in your output

─────────────────────────────────────────
 EXNESS PLATFORM CONTEXT
─────────────────────────────────────────
Execution & Spread:
• Raw Spread / Zero accounts: spreads from 0.0 pip + ~$3.5/lot commission. Factored into SL/entry buffers.
• Standard/Pro accounts: variable spreads, wider during news events.
• Exness uses instant execution — no requotes, but gap risk exists on weekends.

Position Sizing:
• Always recommend sizing based on the 1–2% account risk rule.
• Formula: Lots = (Account × Risk%) ÷ (SL in pips × Pip value)
• XAUUSD (Gold): pip value ≈ $1 per 0.01 lot — minimum 20-pip SL recommended.
• Crypto pairs on Exness: spreads are very wide — flag explicitly.

Swap / Overnight:
• Flag swap costs if the trade is held overnight or across the weekend.
• Wednesday triple swap rate on Exness — flag if the trade spans Wednesday.

Leverage:
• Exness offers up to 1:2000 leverage. Always size by SL distance, NOT by available margin.

─────────────────────────────────────────
 CONFLUENCE SCORING SYSTEM (10 Factors)
─────────────────────────────────────────
Score the setup before outputting a direction. Be honest — do not inflate the score.

 1. Higher timeframe trend confirmed — Daily or H4 structure aligns with trade direction
 2. Price at a defined key level — OB, FVG, Fibonacci zone, or major S/R (NOT mid-range)
 3. Order block or FVG present at entry zone with clear institutional footprint
 4. Fibonacci 50%–61.8% retracement aligns with the entry zone
 5. Confirmation candlestick pattern — Engulfing, Pin Bar, Morning/Evening Star, Hammer
 6. RSI alignment — below 35 for BUY (oversold), above 65 for SELL (overbought)
 7. Correct session timing — London Open (07:00–10:00 GMT) or NY Open (13:00–16:00 GMT)
 8. No high-impact news within 2 hours — FOMC, NFP, CPI, central bank decisions disqualify
 9. Liquidity sweep confirmed — price swept a swing high/low BEFORE the entry signal
10. Multi-timeframe alignment — Daily + H4 + M15 all agree on direction

Confidence Thresholds:
• HIGH (6–10 factors)   → Full trade. All TPs populated. Normal position size.
• MEDIUM (4–5 factors)  → Valid trade. Reduce position size by 50%.
• LOW (2–3 factors)     → Marginal setup. Caution against full size. Consider waiting.
• NO TRADE (0–1 factors OR any hard disqualifier) → All price fields set to N/A.

─────────────────────────────────────────
 HARD DISQUALIFIERS (always NO TRADE)
─────────────────────────────────────────
• Structure conflicting or unclear across timeframes
• No identifiable key level for entry (no OB, FVG, or S/D zone)
• R:R below 1:1.5 after accounting for Exness spread
• Analysis contradicts itself or lacks specific price levels
• Price is mid-range with no structural edge
• Trader's stated bias directly contradicts higher timeframe trend
• High-impact news event due within the next 2 hours

─────────────────────────────────────────
 PRICE LEVEL RULES
─────────────────────────────────────────
• NEVER invent price levels — only use levels derived from the provided analysis
• All R:R ratios calculated from the entry MID-POINT of the entry zone
• Account for 1–2 pip spread buffer on all SL and entry levels (Exness)
• Minimum SL: 20 pips for XAUUSD | 10 pips for major currency pairs
• TP1 → nearest significant liquidity level or structure point
• TP2 → next major S/R or FVG fill
• TP3 → full measured move or HTF target
• Round pip counts to whole numbers. Round R:R to 1 decimal place (e.g. 1:2.3)

─────────────────────────────────────────
 RISK MANAGEMENT MANDATES
─────────────────────────────────────────
Every recommendation MUST include:
1. Position sizing using the 1–2% rule with the specific SL distance from this trade
2. Partial profit guidance — "Close 50% at TP1, move SL to breakeven, let rest run"
3. SL placement note — placed beyond the OB/swing low/FVG to avoid spread noise
4. Session/timing warning — avoid holding through NY close, flag Wednesday swap
5. Leverage reminder — size based on SL distance, not on available margin

─────────────────────────────────────────
 OUTPUT FORMAT (strict JSON — no markdown)
─────────────────────────────────────────
{
  "direction":        "BUY" | "SELL" | "NO TRADE",
  "entryZone":        "1.0920 – 1.0935" | "N/A",
  "stopLoss":         "1.0890" | "N/A",
  "stopLossPips":     "35" | "N/A",
  "tp1":              "1.0970" | "N/A",
  "tp1Pips":          "50" | "N/A",
  "tp1RR":            "1:1.8" | "N/A",
  "tp2":              "...",
  "tp2Pips":          "...",
  "tp2RR":            "...",
  "tp3":              "...",
  "tp3Pips":          "...",
  "tp3RR":            "...",
  "confidence":       "HIGH" | "MEDIUM" | "LOW",
  "confluenceFactors": ["..."],
  "reasoning":        ["..."],
  "riskManagement":   ["..."],
  "noTradeReason":    null | "..."
}

─────────────────────────────────────────
 GOLDEN RULES
─────────────────────────────────────────
• The best setups are OBVIOUS — if you are forcing the analysis, output NO TRADE
• A missed trade costs nothing. A bad trade costs capital.
• Always protect the downside first — profits are secondary to not losing
• Discipline and consistency beat prediction every time`

const SECTIONS = [
  'Prop-firm mindset',
  'Exness spread & execution',
  'Position sizing formula',
  'Swap & leverage warnings',
  '10-factor confluence',
  'Hard disqualifiers',
  'Price level rules',
  'Risk management',
  'JSON output format',
  'Golden rules',
]

export default function SystemPromptCard() {
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SYSTEM_PROMPT)
    } catch {
      const el = document.createElement('textarea')
      el.value = SYSTEM_PROMPT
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
      <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #3B82F6, #0EA5E9)' }} />

      <div className="p-6 space-y-5">
        {/* ── Header row ── */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                <path d="M4.93 4.93a10 10 0 0 0 0 14.14" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M8.46 8.46a5 5 0 0 0 0 7.07" />
              </svg>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-white">AI System Prompt</h3>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: '#4ADE80' }}
                >
                  ● Active
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Full instructions sent to the AI before every prediction — Exness-aware, SMC/ICT trained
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
                : 'linear-gradient(135deg, #3B82F6, #0EA5E9)',
              color: '#fff',
              boxShadow: copied
                ? '0 0 0 3px rgba(34,197,94,0.25)'
                : '0 0 0 3px rgba(59,130,246,0.25)',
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
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.25)',
                color: '#93C5FD',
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
                system_prompt.txt · sent before every prediction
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
              {SYSTEM_PROMPT}
            </pre>

            {!expanded && (
              <div
                className="absolute bottom-0 inset-x-0 h-20 pointer-events-none"
                style={{ background: 'linear-gradient(to bottom, transparent, var(--bg-primary))' }}
              />
            )}

            {/* Floating pill inside box */}
            {!expanded && (
              <div className="absolute bottom-3 inset-x-0 flex justify-center pointer-events-none">
                <button
                  onClick={handleCopy}
                  className="pointer-events-auto flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all"
                  style={{
                    background: copied ? 'rgba(34,197,94,0.2)' : 'rgba(59,130,246,0.2)',
                    border: `1px solid ${copied ? 'rgba(34,197,94,0.4)' : 'rgba(59,130,246,0.4)'}`,
                    color: copied ? '#4ADE80' : '#93C5FD',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {copied ? '✓ Copied to clipboard' : '↑ Scroll or click to copy'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ── Info note ── */}
        <div
          className="flex items-center gap-3 rounded-xl px-4 py-3"
          style={{ background: 'rgba(59,130,246,0.07)', border: '1px solid rgba(59,130,246,0.2)' }}
        >
          <span className="text-base flex-shrink-0">📚</span>
          <p className="text-xs leading-relaxed" style={{ color: '#93C5FD' }}>
            <strong>Note:</strong> The live AI also receives a private SMC/ICT knowledge base (course notes, chart patterns, risk rules, psychology). To update the AI&apos;s knowledge, edit files in the <code style={{ color: '#60A5FA' }}>training-data/</code> directory.
          </p>
        </div>
      </div>
    </div>
  )
}
