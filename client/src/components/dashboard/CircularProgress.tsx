import { cn } from '../../utils/cn'

export function CircularProgress({
  value,
  label,
  colorClass,
}: {
  value: number
  label: string
  colorClass: string
}) {
  const pct = Math.max(0, Math.min(1, value))
  const r = 18
  const c = 2 * Math.PI * r
  const dash = c * pct

  return (
    <div className="flex items-center gap-3">
      <svg width="48" height="48" viewBox="0 0 48 48" className="shrink-0">
        <circle cx="24" cy="24" r={r} stroke="rgba(255,255,255,0.12)" strokeWidth="6" fill="none" />
        <circle
          cx="24"
          cy="24"
          r={r}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          className={cn('origin-center -rotate-90', colorClass)}
          strokeDasharray={`${dash} ${c - dash}`}
        />
      </svg>
      <div className="min-w-0">
        <div className="text-xs text-slate-400">{label}</div>
        <div className="text-sm font-semibold text-slate-100">{Math.round(pct * 100)}%</div>
      </div>
    </div>
  )
}

