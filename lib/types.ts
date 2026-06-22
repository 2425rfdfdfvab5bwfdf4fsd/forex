// ─── Shared union types ───────────────────────────────────────────────────────
// Defined once here and referenced everywhere so a change to valid values
// only needs to happen in one place.

export type TradeDirection  = 'BUY' | 'SELL' | 'NO TRADE'
export type ConfidenceLevel = 'HIGH' | 'MEDIUM' | 'LOW'
export type TradeOutcome    = 'WIN' | 'LOSS' | 'BREAKEVEN' | 'PENDING' | 'MISSED'

// ─── API types ────────────────────────────────────────────────────────────────

export interface PredictionRequest {
  pair: string
  timeframe: string
  session: string
  bias: string
  analysis: string
}

export interface Prediction {
  direction: TradeDirection
  entryZone: string
  stopLoss: string
  stopLossPips: string
  tp1: string
  tp1Pips: string
  tp1RR: string
  tp2: string
  tp2Pips: string
  tp2RR: string
  tp3: string
  tp3Pips: string
  tp3RR: string
  confidence: ConfidenceLevel
  confluenceFactors: string[]
  reasoning: string[]
  riskManagement: string[]
  noTradeReason: string | null
}

// ─── Journal types ────────────────────────────────────────────────────────────

export interface JournalEntry {
  id: string
  date: string
  pair: string
  timeframe: string
  session: string
  bias: string
  direction: TradeDirection
  confidence: ConfidenceLevel
  // Key price levels are flattened here for fast table rendering and CSV export
  // without needing to reach into prediction.* every time.
  entryZone: string
  stopLoss: string
  tp1: string
  tp2: string
  tp3: string
  tp1RR: string
  tp2RR: string
  tp3RR: string
  outcome: TradeOutcome
  notes: string
  // Full prediction stored for the expandable detail row in the journal table.
  prediction: Prediction
}

// ─── Type guard ───────────────────────────────────────────────────────────────

/** Validates that an unknown AI response conforms to the Prediction schema. */
export function isValidPrediction(data: unknown): data is Prediction {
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
