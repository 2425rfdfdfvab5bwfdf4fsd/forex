import { JournalEntry, TradeOutcome } from './types'

const JOURNAL_KEY = 'forex_ai_journal'

export function getJournal(): JournalEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const data = localStorage.getItem(JOURNAL_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveToJournal(entry: JournalEntry): void {
  if (typeof window === 'undefined') return
  const journal = getJournal()
  const existing = journal.findIndex((e) => e.id === entry.id)
  if (existing >= 0) {
    journal[existing] = entry
  } else {
    journal.unshift(entry)
  }
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(journal))
}

export function updateOutcome(id: string, outcome: TradeOutcome, notes: string): void {
  if (typeof window === 'undefined') return
  const journal = getJournal()
  const idx = journal.findIndex((e) => e.id === id)
  if (idx >= 0) {
    journal[idx].outcome = outcome
    journal[idx].notes = notes
    localStorage.setItem(JOURNAL_KEY, JSON.stringify(journal))
  }
}

export function deleteEntry(id: string): void {
  if (typeof window === 'undefined') return
  const journal = getJournal().filter((e) => e.id !== id)
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(journal))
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
    e.tp2, e.tp2RR, e.tp3, e.tp3RR, e.outcome, `"${e.notes.replace(/"/g, '""')}"`,
  ])
  const csv = [headers, ...rows].map((r) => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `forex-journal-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export function getStats(entries: JournalEntry[]) {
  const closed = entries.filter((e) => e.outcome !== 'PENDING')
  const wins = entries.filter((e) => e.outcome === 'WIN').length
  const losses = entries.filter((e) => e.outcome === 'LOSS').length
  const be = entries.filter((e) => e.outcome === 'BREAKEVEN').length
  const winRate = closed.length > 0 ? Math.round((wins / closed.length) * 100) : 0
  return { total: entries.length, wins, losses, breakeven: be, winRate }
}
