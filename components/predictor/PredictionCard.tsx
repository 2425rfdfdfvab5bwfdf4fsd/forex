'use client'
import type { ReactNode } from 'react'
import { Prediction } from '@/lib/types'
import { DIRECTION_STYLES, CONFIDENCE_STYLES } from '@/lib/constants'

interface Props {
  prediction: Prediction
  pair: string
  timeframe: string
  onSave: () => void
  saved: boolean
}

function Badge({ label, color, bg }: { label: string; color: string; bg: string }) {
  return (
    <span
      className="text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
      style={{ color, background: bg }}
    >
      {label}
    </span>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <h4
        className="text-xs font-semibold uppercase tracking-widest"
        style={{ color: 'var(--text-muted)' }}
      >
        {title}
      </h4>
      {children}
    </div>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--text-muted)' }} />
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Returns the value if it's a non-empty string other than "N/A", otherwise a fallback. */
function val(v: string | undefined | null, fallback = 'N/A'): string {
  return v && v !== '' ? v : fallback
}

export default function PredictionCard({ prediction, pair, timeframe, onSave, saved }: Props) {
  const dir  = DIRECTION_STYLES[prediction.direction]
  const conf = CONFIDENCE_STYLES[prediction.confidence]
  const isNoTrade = prediction.direction === 'NO TRADE'

  const tps = [
    { label: 'TP1', price: val(prediction.tp1), pips: val(prediction.tp1Pips), rr: val(prediction.tp1RR) },
    { label: 'TP2', price: val(prediction.tp2), pips: val(prediction.tp2Pips), rr: val(prediction.tp2RR) },
    { label: 'TP3', price: val(prediction.tp3), pips: val(prediction.tp3Pips), rr: val(prediction.tp3RR) },
  ]

  return (
    <div className="card overflow-hidden" style={{ borderColor: dir.border }}>
      {/* Header */}
      <div
        className="px-6 py-5 flex items-center justify-between"
        style={{ background: dir.bg, borderBottom: `1px solid ${dir.border}30` }}
      >
        <div className="flex items-center gap-4">
          <span className="text-2xl font-bold" style={{ color: dir.color }}>
            {dir.icon} {dir.label}
          </span>
          <div className="h-6 w-px" style={{ background: 'var(--border)' }} />
          <Badge label={`${conf.label} CONFIDENCE`} color={conf.color} bg={conf.bg} />
        </div>

        <div className="flex items-center gap-3">
          <span className="mono text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            {pair} · {timeframe}
          </span>
          {!isNoTrade && (
            <button
              onClick={onSave}
              disabled={saved}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                background: saved ? 'rgba(34,197,94,0.15)' : 'var(--bg-elevated)',
                color: saved ? '#22C55E' : 'var(--text-primary)',
                border: `1px solid ${saved ? '#22C55E40' : 'var(--border)'}`,
                cursor: saved ? 'default' : 'pointer',
              }}
            >
              {saved ? '✓ Saved to Journal' : 'Save to Journal'}
            </button>
          )}
        </div>
      </div>

      {isNoTrade ? (
        <div className="p-6 space-y-4">
          <Section title="Why No Trade">
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {val(prediction.noTradeReason, 'No reason provided.')}
            </p>
          </Section>
          {prediction.reasoning.length > 0 && (
            <Section title="Analysis Notes">
              <BulletList items={prediction.reasoning} />
            </Section>
          )}
        </div>
      ) : (
        <div className="p-6 space-y-6">
          {/* Price levels */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="card-elevated p-4 space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Entry Zone
              </p>
              <p className="mono text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {val(prediction.entryZone)}
              </p>
            </div>

            <div className="card-elevated p-4 space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider" style={{ color: '#EF4444', opacity: 0.8 }}>
                Stop Loss
              </p>
              <p className="mono text-sm font-semibold" style={{ color: '#EF4444' }}>
                {val(prediction.stopLoss)}
              </p>
              <p className="mono text-xs" style={{ color: 'var(--text-muted)' }}>
                {val(prediction.stopLossPips)} pips
              </p>
            </div>

            <div className="col-span-2 grid grid-cols-3 gap-3">
              {tps.map((tp) => (
                <div key={tp.label} className="card-elevated p-4 space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wider" style={{ color: '#22C55E', opacity: 0.8 }}>
                    {tp.label}
                  </p>
                  <p className="mono text-sm font-semibold" style={{ color: '#22C55E' }}>
                    {tp.price}
                  </p>
                  <p className="mono text-xs" style={{ color: 'var(--text-muted)' }}>
                    {tp.pips}p · {tp.rr}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t" style={{ borderColor: 'var(--border)' }} />

          <div className="grid md:grid-cols-3 gap-6">
            <Section title="Confluence Factors">
              <BulletList items={prediction.confluenceFactors} />
            </Section>
            <Section title="Reasoning">
              <BulletList items={prediction.reasoning} />
            </Section>
            <Section title="Risk Management">
              <BulletList items={prediction.riskManagement} />
            </Section>
          </div>
        </div>
      )}
    </div>
  )
}
