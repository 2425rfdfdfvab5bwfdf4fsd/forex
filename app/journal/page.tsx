'use client'
import { useState, useEffect, useCallback } from 'react'
import { JournalEntry, TradeOutcome } from '@/lib/types'
import { getJournal, updateOutcome, deleteEntry, exportToCSV, getStats } from '@/lib/journal'
import OutcomeModal from '@/components/OutcomeModal'

const OUTCOME_STYLES: Record<TradeOutcome, { color: string; bg: string; label: string }> = {
  WIN:       { color: '#22C55E', bg: 'rgba(34,197,94,0.15)',    label: 'Win' },
  LOSS:      { color: '#EF4444', bg: 'rgba(239,68,68,0.15)',    label: 'Loss' },
  BREAKEVEN: { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)',   label: 'B/E' },
  PENDING:   { color: '#3B82F6', bg: 'rgba(59,130,246,0.15)',   label: 'Open' },
  MISSED:    { color: '#9CA3AF', bg: 'rgba(156,163,175,0.15)',  label: 'Missed' },
}

const DIR_STYLES = {
  BUY:        { color: '#22C55E' },
  SELL:       { color: '#EF4444' },
  'NO TRADE': { color: '#9CA3AF' },
}

const CONF_STYLES = {
  HIGH:   { color: '#F59E0B' },
  MEDIUM: { color: '#3B82F6' },
  LOW:    { color: '#EAB308' },
}

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [modal, setModal] = useState<JournalEntry | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

  const load = useCallback(() => setEntries(getJournal()), [])

  useEffect(() => { load() }, [load])

  function handleSaveOutcome(outcome: TradeOutcome, notes: string) {
    if (!modal) return
    updateOutcome(modal.id, outcome, notes)
    setModal(null)
    load()
  }

  function handleDelete(id: string) {
    if (!confirm('Delete this journal entry?')) return
    deleteEntry(id)
    load()
  }

  const stats = getStats(entries)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Trade Journal</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Track and review all your saved predictions
          </p>
        </div>
        {entries.length > 0 && (
          <button
            onClick={() => exportToCSV(entries)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all"
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}
          >
            ↓ Export CSV
          </button>
        )}
      </div>

      {/* Stats bar */}
      {entries.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: 'Total Trades', value: stats.total, color: 'var(--text-primary)' },
            { label: 'Wins', value: stats.wins, color: '#22C55E' },
            { label: 'Losses', value: stats.losses, color: '#EF4444' },
            { label: 'Break-even', value: stats.breakeven, color: '#F59E0B' },
            { label: 'Win Rate', value: `${stats.winRate}%`, color: stats.winRate >= 50 ? '#22C55E' : '#EF4444' },
          ].map((s) => (
            <div key={s.label} className="card-elevated p-4 text-center space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                {s.label}
              </p>
              <p className="text-xl font-bold mono" style={{ color: s.color }}>
                {s.value}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {entries.length === 0 && (
        <div
          className="card p-16 text-center space-y-3"
          style={{ borderStyle: 'dashed' }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mx-auto"
            style={{ background: 'var(--bg-elevated)' }}
          >
            📓
          </div>
          <h3 className="font-semibold text-white">No journal entries yet</h3>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Make a prediction on the Predictor page and click &quot;Save to Journal&quot; to start tracking your trades.
          </p>
        </div>
      )}

      {/* Journal table */}
      {entries.length > 0 && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-elevated)' }}>
                  {['Date', 'Pair', 'TF', 'Session', 'Direction', 'Confidence', 'Entry', 'SL', 'TP1', 'TP2', 'TP3', 'Outcome', ''].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, idx) => {
                  const isExpanded = expanded === entry.id
                  const outStyle = OUTCOME_STYLES[entry.outcome]
                  const dirStyle = DIR_STYLES[entry.direction]
                  const confStyle = CONF_STYLES[entry.confidence]

                  return (
                    <>
                      <tr
                        key={entry.id}
                        className="cursor-pointer transition-colors"
                        style={{
                          borderBottom: isExpanded ? 'none' : '1px solid var(--border)',
                          background: isExpanded ? 'var(--bg-elevated)' : idx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
                        }}
                        onClick={() => setExpanded(isExpanded ? null : entry.id)}
                      >
                        <td className="px-4 py-3 mono text-xs whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
                          {new Date(entry.date).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3 font-semibold mono whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>
                          {entry.pair}
                        </td>
                        <td className="px-4 py-3 mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                          {entry.timeframe}
                        </td>
                        <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: 'var(--text-secondary)' }}>
                          {entry.session}
                        </td>
                        <td className="px-4 py-3 font-bold text-xs" style={{ color: dirStyle.color }}>
                          {entry.direction}
                        </td>
                        <td className="px-4 py-3 text-xs font-semibold" style={{ color: confStyle.color }}>
                          {entry.confidence}
                        </td>
                        <td className="px-4 py-3 mono text-xs whitespace-nowrap" style={{ color: 'var(--text-secondary)' }}>
                          {entry.entryZone}
                        </td>
                        <td className="px-4 py-3 mono text-xs" style={{ color: '#EF4444' }}>
                          {entry.stopLoss}
                        </td>
                        <td className="px-4 py-3 mono text-xs" style={{ color: '#22C55E' }}>
                          {entry.tp1}
                        </td>
                        <td className="px-4 py-3 mono text-xs" style={{ color: '#22C55E' }}>
                          {entry.tp2}
                        </td>
                        <td className="px-4 py-3 mono text-xs" style={{ color: '#22C55E' }}>
                          {entry.tp3}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={(e) => { e.stopPropagation(); setModal(entry) }}
                            className="px-2.5 py-1 rounded-full text-xs font-semibold"
                            style={{ color: outStyle.color, background: outStyle.bg }}
                          >
                            {outStyle.label}
                          </button>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleDelete(entry.id) }}
                            className="text-xs transition-colors"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            ✕
                          </button>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr key={`${entry.id}-expanded`}>
                          <td
                            colSpan={13}
                            className="px-6 py-4"
                            style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)' }}
                          >
                            <div className="grid md:grid-cols-3 gap-6 text-sm">
                              {entry.prediction.confluenceFactors?.length > 0 && (
                                <div className="space-y-2">
                                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                    Confluence
                                  </p>
                                  <ul className="space-y-1">
                                    {entry.prediction.confluenceFactors.map((f, i) => (
                                      <li key={i} className="text-xs" style={{ color: 'var(--text-secondary)' }}>• {f}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {entry.prediction.reasoning?.length > 0 && (
                                <div className="space-y-2">
                                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                    Reasoning
                                  </p>
                                  <ul className="space-y-1">
                                    {entry.prediction.reasoning.map((r, i) => (
                                      <li key={i} className="text-xs" style={{ color: 'var(--text-secondary)' }}>• {r}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {entry.notes && (
                                <div className="space-y-2">
                                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                    Notes
                                  </p>
                                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{entry.notes}</p>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {modal && (
        <OutcomeModal
          entryId={modal.id}
          currentOutcome={modal.outcome}
          currentNotes={modal.notes}
          onClose={() => setModal(null)}
          onSave={handleSaveOutcome}
        />
      )}
    </div>
  )
}
