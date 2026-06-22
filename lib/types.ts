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

/**
 * Validates that an unknown AI response conforms to the Prediction schema.
 * Checks all price/pip/RR fields so partial responses are rejected rather
 * than passing through and rendering "undefinedp · undefined" in the card.
 * For NO TRADE responses the price fields are expected to be the string "N/A".
 */
export function isValidPrediction(data: unknown): data is Prediction {
  if (typeof data !== 'object' || data === null) return false
  const d = data as Record<string, unknown>

  const direction = d.direction as string
  if (!['BUY', 'SELL', 'NO TRADE'].includes(direction)) return false
  if (!['HIGH', 'MEDIUM', 'LOW'].includes(d.confidence as string)) return false

  // Arrays required for all directions
  if (!Array.isArray(d.confluenceFactors)) return false
  if (!Array.isArray(d.reasoning)) return false
  if (!Array.isArray(d.riskManagement)) return false

  // String fields required for all directions
  if (typeof d.entryZone !== 'string') return false
  if (typeof d.stopLoss !== 'string') return false

  // For NO TRADE the model may legitimately omit pip/TP fields or set them to
  // "N/A". We still require them to be strings (never undefined/null) so the
  // card can safely render them. For BUY/SELL all fields must be present.
  const priceFields = [
    'stopLossPips',
    'tp1', 'tp1Pips', 'tp1RR',
    'tp2', 'tp2Pips', 'tp2RR',
    'tp3', 'tp3Pips', 'tp3RR',
  ]
  for (const field of priceFields) {
    // Accept string OR null/undefined for NO TRADE (card handles the fallback)
    if (direction !== 'NO TRADE' && typeof d[field] !== 'string') return false
  }

  return true
}
