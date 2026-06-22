// ─── Trading form options ─────────────────────────────────────────────────────

export const PAIRS = [
  'EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'AUD/USD', 'USD/CAD', 'NZD/USD',
  'EUR/GBP', 'EUR/JPY', 'GBP/JPY', 'AUD/JPY', 'EUR/AUD', 'GBP/AUD',
  'XAU/USD', 'XAG/USD', 'US30', 'NAS100', 'SPX500',
] as const

export const TIMEFRAMES = ['M1', 'M5', 'M15', 'M30', 'H1', 'H4', 'D1', 'W1'] as const

export const SESSIONS = ['Asian', 'London', 'New York', 'London/NY Overlap'] as const

export const BIASES = ['No Bias', 'Bullish', 'Bearish'] as const

// ─── Validation limits ────────────────────────────────────────────────────────

/** Minimum characters enforced in the browser before the form can submit. */
export const MIN_ANALYSIS_CHARS = 100

/** Minimum characters enforced server-side (lower — allows for a small discrepancy). */
export const MIN_ANALYSIS_SERVER_CHARS = 50

/** Maximum characters accepted from the analysis textarea (strips the rest). */
export const SANITIZE_MAX_CHARS = 8000

// ─── AI model configuration ───────────────────────────────────────────────────

export const AI_MODELS = {
  primary:  'meta-llama/llama-4-maverick-17b-128e-instruct',
  fallback: 'llama-3.1-8b-instant',
} as const

export const AI_CONFIG = {
  temperature: 0.3,
  maxTokens: 1500,
} as const

// ─── Shared form field style ──────────────────────────────────────────────────

export const FIELD_STYLE = {
  background:   'var(--bg-elevated)',
  border:       '1px solid var(--border)',
  color:        'var(--text-primary)',
  borderRadius: '8px',
  padding:      '0.625rem 0.875rem',
  fontSize:     '0.875rem',
  width:        '100%',
} as const

// ─── Outcome badge styles (journal + outcome modal) ───────────────────────────

export const OUTCOME_STYLES = {
  WIN:       { color: '#22C55E', bg: 'rgba(34,197,94,0.15)',   label: 'Win' },
  LOSS:      { color: '#EF4444', bg: 'rgba(239,68,68,0.15)',   label: 'Loss' },
  BREAKEVEN: { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)',  label: 'B/E' },
  PENDING:   { color: '#3B82F6', bg: 'rgba(59,130,246,0.15)',  label: 'Open' },
  MISSED:    { color: '#9CA3AF', bg: 'rgba(156,163,175,0.15)', label: 'Missed' },
} as const

// ─── Direction styles (prediction card + journal table) ───────────────────────

export const DIRECTION_STYLES = {
  BUY: {
    bg:     'rgba(34,197,94,0.12)',
    border: '#22C55E',
    color:  '#22C55E',
    label:  'BUY',
    icon:   '▲',
  },
  SELL: {
    bg:     'rgba(239,68,68,0.12)',
    border: '#EF4444',
    color:  '#EF4444',
    label:  'SELL',
    icon:   '▼',
  },
  'NO TRADE': {
    bg:     'rgba(107,114,128,0.12)',
    border: '#6B7280',
    color:  '#9CA3AF',
    label:  'NO TRADE',
    icon:   '—',
  },
} as const

// ─── Confidence badge styles (prediction card + journal table) ────────────────

export const CONFIDENCE_STYLES = {
  HIGH:   { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)',  label: 'HIGH' },
  MEDIUM: { color: '#3B82F6', bg: 'rgba(59,130,246,0.15)', label: 'MEDIUM' },
  LOW:    { color: '#EAB308', bg: 'rgba(234,179,8,0.12)',   label: 'LOW' },
} as const
