import type { Metadata, ReactNode } from 'next'
import './globals.css'
import Nav from '@/components/layout/Nav'

export const metadata: Metadata = {
  title: 'Forex AI Predictor',
  description: 'AI-powered Forex trade predictions using professional SMC & ICT strategies',
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
        <Nav />
        <main className="max-w-5xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
