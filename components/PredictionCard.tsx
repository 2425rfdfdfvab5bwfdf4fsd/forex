'use client'
import { Prediction } from '@/lib/types'

interface Props {
  prediction: Prediction
  pair: string
  timeframe: string
  onSave: () => void
  saved: boolean
}

const DIRECTION_STYLES = {
  BUY: {
    bg: 'rgba(34,197,94,0.12)',
    border: '#22C55E',
    color: '#22C55E',
    dot: '#22C55E',
    label: 'BUY',
    icon: '▲',
  },
  SELL: {
    bg: 'rgba(239,68,68,0.12)',
    border: '#EF4444',
    color: '#EF4444',
    dot: '#EF4444',
    label: 'SELL',
    icon: '▼',
  },
  'NO TRADE': {
    bg: 'rgba(107,114,128,0.12)',
    border: '#6B7280',
    color: '#9CA3AF',
    dot: '#6B7280',
    label: 'NO TRADE',
    icon: '—',
  },
}

const CONFIDENCE_STYLES = {
  HIGH: { color: '#F59E0B', bg: 'rgba(245,158,11,0.15)', label: 'HIGH' },
  MEDIUM: { color: '#3B82F6', bg: 'rgba(59,130,246,0.15)', label: 'MEDIUM' },
  LOW: { color: '#EAB308', bg: 'rgba(234,179,8,0.12)', label: 'LOW' },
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

function Section({ title, children }: { title: string; children: React.ReactNode }) {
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

export default function PredictionCard({ prediction, pair, timeframe, onSave, saved }: Props) {
  const dir = DIRECTION_STYLES[prediction.direction]
  const conf = CONFIDENCE_STYLES[prediction.confidence]
  const isNoTrade = prediction.direction === 'NO TRADE'

  return (
    <div
      className="card overflow-hidden"
      style={{ borderColor: dir.border }}
    >
      {/* Header */}
      <div
        className="px-6 py-5 flex items-center justify-between"
        style={{ background: dir.bg, borderBottom: `1px solid ${dir.border}30` }}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold" style={{ color: dir.color }}>
              {dir.icon} {dir.label}
            </span>
          </div>
          <div
            className="h-6 w-px"
            style={{ background: 'var(--border)' }}
          />
          <Badge label={`${conf.label} CONFIDENCE`} color={conf.color} bg={conf.bg} />
        </div>

        <div className="flex items-center gap-3">
          <span
            className="mono text-sm font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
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
        /* NO TRADE layout */
        <div className="p-6 space-y-4">
          <Section title="Why No Trade">
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {prediction.noTradeReason}
            </p>
          </Section>
          {prediction.reasoning.length > 0 && (
            <Section title="Analysis Notes">
              <BulletList items={prediction.reasoning} />
            </Section>
          )}
        </div>
      ) : (
        /* BUY / SELL layout */
        <div className="p-6 space-y-6">
          {/* Price levels grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="card-elevated p-4 space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Entry Zone
              </p>
              <p className="mono text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {prediction.entryZone}
              </p>
            </div>

            <div className="card-elevated p-4 space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider" style={{ color: '#EF4444', opacity: 0.8 }}>
                Stop Loss
              </p>
              <p className="mono text-sm font-semibold" style={{ color: '#EF4444' }}>
                {prediction.stopLoss}
              </p>
              <p className="mono text-xs" style={{ color: 'var(--text-muted)' }}>
                {prediction.stopLossPips} pips
              </p>
            </div>

            <div
              className="card-elevated p-4 space-y-1 col-span-2 md:col-span-2 grid grid-cols-3 gap-3"
              style={{ background: 'transparent', border: 'none', padding: 0 }}
            >
              {[
                { label: 'TP1', price: prediction.tp1, pips: prediction.tp1Pips, rr: prediction.tp1RR },
                { label: 'TP2', price: prediction.tp2, pips: prediction.tp2Pips, rr: prediction.tp2RR },
                { label: 'TP3', price: prediction.tp3, pips: prediction.tp3Pips, rr: prediction.tp3RR },
              ].map((tp) => (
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

          <div
            className="border-t"
            style={{ borderColor: 'var(--border)' }}
          />

          {/* Confluence, Reasoning, Risk */}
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
