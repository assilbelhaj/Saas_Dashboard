import { GlassCard } from '../ui/GlassCard'

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-6">
        <div>
          <div className="h-4 w-32 rounded bg-slate-900/5 dark:bg-white/10" />
          <div className="mt-3 h-9 w-72 rounded bg-slate-900/5 dark:bg-white/10" />
        </div>
        <div className="hidden h-10 w-48 rounded-xl bg-slate-900/5 dark:bg-white/10 md:block" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <GlassCard key={i} hover={false} className="p-5">
            <div className="h-4 w-32 rounded bg-slate-900/5 dark:bg-white/10" />
            <div className="mt-5 h-8 w-40 rounded bg-slate-900/5 dark:bg-white/10" />
            <div className="mt-4 h-4 w-20 rounded bg-slate-900/5 dark:bg-white/10" />
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <GlassCard hover={false} className="lg:col-span-3">
          <div className="p-5">
            <div className="h-4 w-40 rounded bg-slate-900/5 dark:bg-white/10" />
            <div className="mt-6 h-64 rounded-xl bg-slate-900/5 dark:bg-white/10" />
          </div>
        </GlassCard>
        <GlassCard hover={false} className="lg:col-span-2">
          <div className="p-5">
            <div className="h-4 w-40 rounded bg-slate-900/5 dark:bg-white/10" />
            <div className="mt-6 h-64 rounded-xl bg-slate-900/5 dark:bg-white/10" />
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <GlassCard key={i} hover={false} className="p-5">
            <div className="h-4 w-44 rounded bg-slate-900/5 dark:bg-white/10" />
            <div className="mt-6 h-56 rounded-xl bg-slate-900/5 dark:bg-white/10" />
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
