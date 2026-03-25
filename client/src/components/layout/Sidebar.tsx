import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '../../utils/cn'
import { navItems } from './navItems'

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 92 : 280 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={cn(
        'hidden h-[100svh] shrink-0 border-r md:block',
        'border-slate-200/60 bg-white/60 backdrop-blur-glass dark:border-white/10 dark:bg-white/[0.04]',
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 px-4 py-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-accent/60 to-white/5 text-sm font-bold text-white">
              SA
            </div>
            {!collapsed ? (
              <div className="min-w-0">
                <div className="font-heading text-sm font-semibold text-slate-900 dark:text-slate-100">SaaS Analytics</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">AI Dashboard</div>
              </div>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onToggle}
            className={cn(
              'grid h-10 w-10 place-items-center rounded-xl border',
              'border-slate-200/60 bg-white/70 text-slate-900 hover:bg-white/80 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10',
            )}
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        <nav className="mt-2 flex-1 space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/app'}
                className={({ isActive }) =>
                  cn(
                    'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium',
                    'text-slate-700 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-slate-100',
                    isActive ? 'bg-slate-900/5 text-slate-900 dark:bg-white/10 dark:text-slate-100 dark:shadow-glow' : '',
                  )
                }
              >
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-slate-900/5 text-slate-900 group-hover:bg-slate-900/10 dark:bg-white/5 dark:text-slate-200 dark:group-hover:bg-white/10">
                  <Icon className="h-4 w-4" />
                </div>
                {!collapsed ? <span className="truncate">{item.label}</span> : null}
              </NavLink>
            )
          })}
        </nav>

        <div className="px-4 pb-5">
          <div className="rounded-xl2 border border-slate-200/60 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-200">Live updates</div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">Real-time notifications enabled</div>
          </div>
        </div>
      </div>
    </motion.aside>
  )
}
