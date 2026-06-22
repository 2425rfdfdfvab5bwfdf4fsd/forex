export default function LoadingSkeleton() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div
        className="px-6 py-5 flex items-center justify-between"
        style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-elevated)' }}
      >
        <div className="flex items-center gap-4">
          <div className="skeleton h-7 w-24 rounded" />
          <div className="skeleton h-6 w-36 rounded-full" />
        </div>
        <div className="skeleton h-8 w-32 rounded-lg" />
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card-elevated p-4 space-y-2">
              <div className="skeleton h-3 w-16 rounded" />
              <div className="skeleton h-5 w-24 rounded" />
              <div className="skeleton h-3 w-12 rounded" />
            </div>
          ))}
        </div>

        <div className="border-t" style={{ borderColor: 'var(--border)' }} />

        <div className="grid md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="skeleton h-3 w-28 rounded" />
              {[...Array(4)].map((_, j) => (
                <div key={j} className="skeleton h-4 rounded" style={{ width: `${70 + Math.random() * 30}%` }} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
