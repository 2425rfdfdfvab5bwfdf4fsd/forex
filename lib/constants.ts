export const PAIRS = [
  'EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'AUD/USD', 'USD/CAD', 'NZD/USD',
  'EUR/GBP', 'EUR/JPY', 'GBP/JPY', 'AUD/JPY', 'EUR/AUD', 'GBP/AUD',
  'XAU/USD', 'XAG/USD', 'US30', 'NAS100', 'SPX500',
] as const

export const TIMEFRAMES = ['M1', 'M5', 'M15', 'M30', 'H1', 'H4', 'D1', 'W1'] as const

export const SESSIONS = ['Asian', 'London', 'New York', 'London/NY Overlap'] as const

export const BIASES = ['No Bias', 'Bullish', 'Bearish'] as const

export const MIN_ANALYSIS_CHARS = 100

export const FIELD_STYLE = {
  background: 'var(--bg-elevated)',
  border: '1px solid var(--border)',
  color: 'var(--text-primary)',
  borderRadius: '8px',
  padding: '0.625rem 0.875rem',
  fontSize: '0.875rem',
  width: '100%',
} as const

export const OUTCOME_STYLES = {
  WIN:       { color: '#22C55E', bg: 'rgba(34,197,94,0.15)',   label: 'Win' },
  LOSS:      { color: '#EF4444', bg: 'rgba(239,68,68,0.15)',   label: 'Loss' },
  BREAKEVEN: { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)',  label: 'B/E' },
  PENDING:   { color: '#3B82F6', bg: 'rgba(59,130,246,0.15)',  label: 'Open' },
  MISSED:    { color: '#9CA3AF', bg: 'rgba(156,163,175,0.15)', label: 'Missed' },
} as const

export const DIRECTION_STYLES = {
  BUY: {
    bg: 'rgba(34,197,94,0.12)',
    border: '#22C55E',
    color: '#22C55E',
    label: 'BUY',
    icon: '▲',
  },
  SELL: {
    bg: 'rgba(239,68,68,0.12)',
    border: '#EF4444',
    color: '#EF4444',
    label: 'SELL',
    icon: '▼',
  },
  'NO TRADE': {
    bg: 'rgba(107,114,128,0.12)',
    border: '#6B7280',
    color: '#9CA3AF',
    label: 'NO TRADE',
    icon: '—',
  },
} as const

export const CONFIDENCE_STYLES = {
  HIGH:   { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)',  label: 'HIGH' },
  MEDIUM: { color: '#3B82F6', bg: 'rgba(59,130,246,0.15)', label: 'MEDIUM' },
  LOW:    { color: '#EAB308', bg: 'rgba(234,179,8,0.12)',   label: 'LOW' },
} as const
