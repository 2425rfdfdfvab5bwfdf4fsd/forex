'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Nav() {
  const path = usePathname()

  return (
    <nav
      className="border-b sticky top-0 z-50"
      style={{ background: '#0F1117', borderColor: 'var(--border)' }}
    >
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
            style={{ background: 'linear-gradient(135deg, #22C55E, #3B82F6)' }}
          >
            FX
          </div>
          <span className="font-semibold text-white tracking-tight">
            Forex AI Predictor
          </span>
        </div>

        <div className="flex items-center gap-1">
          <Link
            href="/"
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              color: path === '/' ? '#F1F5F9' : 'var(--text-secondary)',
              background: path === '/' ? 'var(--bg-elevated)' : 'transparent',
            }}
          >
            Predictor
          </Link>
          <Link
            href="/journal"
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              color: path === '/journal' ? '#F1F5F9' : 'var(--text-secondary)',
              background: path === '/journal' ? 'var(--bg-elevated)' : 'transparent',
            }}
          >
            Journal
          </Link>
        </div>
      </div>
    </nav>
  )
}
