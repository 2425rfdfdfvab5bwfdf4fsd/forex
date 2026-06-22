export interface PredictionRequest {
  pair: string
  timeframe: string
  session: string
  bias: string
  analysis: string
}

export interface Prediction {
  direction: 'BUY' | 'SELL' | 'NO TRADE'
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
  confidence: 'HIGH' | 'MEDIUM' | 'LOW'
  confluenceFactors: string[]
  reasoning: string[]
  riskManagement: string[]
  noTradeReason: string | null
}

export type TradeOutcome = 'WIN' | 'LOSS' | 'BREAKEVEN' | 'PENDING' | 'MISSED'

export interface JournalEntry {
  id: string
  date: string
  pair: string
  timeframe: string
  session: string
  bias: string
  direction: 'BUY' | 'SELL' | 'NO TRADE'
  confidence: 'HIGH' | 'MEDIUM' | 'LOW'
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
  prediction: Prediction
}
