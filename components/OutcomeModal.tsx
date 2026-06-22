'use client'
import { useState } from 'react'
import { TradeOutcome } from '@/lib/types'

interface Props {
  entryId: string
  currentOutcome: TradeOutcome
  currentNotes: string
  onClose: () => void
  onSave: (outcome: TradeOutcome, notes: string) => void
}

const OUTCOMES: { value: TradeOutcome; label: string; color: string; bg: string }[] = [
  { value: 'WIN', label: 'Win', color: '#22C55E', bg: 'rgba(34,197,94,0.15)' },
  { value: 'LOSS', label: 'Loss', color: '#EF4444', bg: 'rgba(239,68,68,0.15)' },
  { value: 'BREAKEVEN', label: 'Break-even', color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
  { value: 'PENDING', label: 'Still Open', color: '#3B82F6', bg: 'rgba(59,130,246,0.15)' },
  { value: 'MISSED', label: 'Missed', color: '#9CA3AF', bg: 'rgba(156,163,175,0.15)' },
]

export default function OutcomeModal({ currentOutcome, currentNotes, onClose, onSave }: Props) {
  const [outcome, setOutcome] = useState<TradeOutcome>(currentOutcome)
  const [notes, setNotes] = useState(currentNotes)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)' }}
      onClick={onClose}
    >
      <div
        className="card w-full max-w-md p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white">Update Trade Outcome</h3>
          <button
            onClick={onClose}
            className="text-xl leading-none"
            style={{ color: 'var(--text-muted)' }}
          >
            ×
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Outcome
          </label>
          <div className="grid grid-cols-2 gap-2">
            {OUTCOMES.map((o) => (
              <button
                key={o.value}
                onClick={() => setOutcome(o.value)}
                className="py-2.5 px-4 rounded-lg text-sm font-medium transition-all border"
                style={{
                  color: outcome === o.value ? o.color : 'var(--text-secondary)',
                  background: outcome === o.value ? o.bg : 'var(--bg-elevated)',
                  borderColor: outcome === o.value ? o.color + '60' : 'var(--border)',
                }}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Notes (optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="What happened? What did you learn?"
            className="w-full rounded-lg px-3 py-2.5 text-sm resize-none focus:outline-none"
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
            }}
          />
        </div>

        <div className="flex gap-3 pt-1">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-lg text-sm font-medium border"
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(outcome, notes)}
            className="flex-1 py-2.5 rounded-lg text-sm font-medium"
            style={{ background: '#22C55E', color: '#000' }}
          >
            Save Outcome
          </button>
        </div>
      </div>
    </div>
  )
}
