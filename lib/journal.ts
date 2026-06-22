import { JournalEntry, TradeOutcome } from './types'

const JOURNAL_KEY = 'forex_ai_journal'

// ─── Private helpers ──────────────────────────────────────────────────────────

function isClient(): boolean {
  return typeof window !== 'undefined'
}

function persistJournal(entries: JournalEntry[]): void {
  try {
    localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries))
  } catch (err) {
    console.error('[journal] Failed to persist — storage may be full:', err)
    throw new Error('Journal storage is full. Please export and clear some entries.')
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

export function getJournal(): JournalEntry[] {
  if (!isClient()) return []
  try {
    const raw = localStorage.getItem(JOURNAL_KEY)
    return raw ? (JSON.parse(raw) as JournalEntry[]) : []
  } catch {
    return []
  }
}

export function saveToJournal(entry: JournalEntry): void {
  if (!isClient()) return
  const journal = getJournal()
  const existingIndex = journal.findIndex((e) => e.id === entry.id)
  if (existingIndex >= 0) {
    journal[existingIndex] = entry
  } else {
    journal.unshift(entry) // newest first
  }
  persistJournal(journal)
}

export function updateOutcome(id: string, outcome: TradeOutcome, notes: string): void {
  if (!isClient()) return
  const journal = getJournal()
  const index = journal.findIndex((e) => e.id === id)
  if (index >= 0) {
    journal[index] = { ...journal[index], outcome, notes }
    persistJournal(journal)
  }
}

export function deleteEntry(id: string): void {
  if (!isClient()) return
  persistJournal(getJournal().filter((e) => e.id !== id))
}

export function exportToCSV(entries: JournalEntry[]): void {
  const headers = [
    'Date', 'Pair', 'Timeframe', 'Session', 'Bias', 'Direction',
    'Confidence', 'Entry Zone', 'Stop Loss', 'TP1', 'TP1 R:R',
    'TP2', 'TP2 R:R', 'TP3', 'TP3 R:R', 'Outcome', 'Notes',
  ]

  const rows = entries.map((e) => [
    e.date, e.pair, e.timeframe, e.session, e.bias, e.direction,
    e.confidence, e.entryZone, e.stopLoss, e.tp1, e.tp1RR,
    e.tp2, e.tp2RR, e.tp3, e.tp3RR, e.outcome,
    `"${e.notes.replace(/"/g, '""')}"`, // escape double-quotes for CSV
  ])

  const csv  = [headers, ...rows].map((row) => row.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url  = URL.createObjectURL(blob)

  const link      = document.createElement('a')
  link.href       = url
  link.download   = `forex-journal-${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

export function getStats(entries: JournalEntry[]) {
  const closed  = entries.filter((e) => e.outcome !== 'PENDING')
  const wins    = entries.filter((e) => e.outcome === 'WIN').length
  const losses  = entries.filter((e) => e.outcome === 'LOSS').length
  const be      = entries.filter((e) => e.outcome === 'BREAKEVEN').length
  const winRate = closed.length > 0 ? Math.round((wins / closed.length) * 100) : 0
  return { total: entries.length, wins, losses, breakeven: be, winRate }
}
