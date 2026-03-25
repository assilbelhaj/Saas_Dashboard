import { cn } from '../../utils/cn'

export function FloatingInput({
  label,
  type = 'text',
  value,
  onChange,
  autoComplete,
  error,
}: {
  label: string
  type?: string
  value: string
  onChange: (v: string) => void
  autoComplete?: string
  error?: string
}) {
  const hasValue = value.length > 0
  return (
    <label className="block">
      <div
        className={cn(
          'relative rounded-xl border bg-white/70 px-4 py-3 dark:bg-white/5',
          error ? 'border-alert/50' : 'border-slate-200/60 dark:border-white/10',
          'focus-within:border-accent/60 focus-within:bg-white/80 dark:focus-within:bg-white/10',
        )}
      >
        <div
          className={cn(
            'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500 transition-all dark:text-slate-400',
            hasValue ? 'top-2 translate-y-0 text-xs text-slate-600 dark:text-slate-300' : '',
          )}
        >
          {label}
        </div>
        <input
          type={type}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          className="mt-3 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-transparent dark:text-slate-100"
          placeholder={label}
        />
      </div>
      {error ? <div className="mt-2 text-sm text-alert">{error}</div> : null}
    </label>
  )
}
