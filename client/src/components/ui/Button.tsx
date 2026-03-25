import { Loader2 } from 'lucide-react'
import { cn } from '../../utils/cn'

export function Button({
  children,
  loading,
  variant = 'primary',
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean
  variant?: 'primary' | 'secondary' | 'ghost'
}) {
  const styles =
    variant === 'primary'
      ? 'bg-accent text-white hover:opacity-95 shadow-glow'
      : variant === 'secondary'
        ? 'border border-slate-200/60 bg-white/70 text-slate-900 hover:bg-white/80 dark:border-white/10 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/15'
        : 'bg-transparent text-slate-900 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/10'

  return (
    <button
      {...props}
      disabled={props.disabled || loading}
      className={cn(
        'inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold',
        'transition active:scale-[0.99] disabled:opacity-60',
        styles,
        className,
      )}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {children}
    </button>
  )
}
