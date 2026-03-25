import { NavLink } from 'react-router-dom'
import { cn } from '../../utils/cn'
import { navItems } from './navItems'

export function MobileTabBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200/60 bg-white/70 px-3 py-2 backdrop-blur-glass dark:border-white/10 dark:bg-navy/70 md:hidden">
      <div className="mx-auto flex max-w-md gap-2 overflow-x-auto pb-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/app'}
              className={({ isActive }) =>
                cn(
                  'flex min-w-[92px] flex-col items-center justify-center rounded-xl px-2 py-2 text-xs font-medium',
                  isActive
                    ? 'bg-slate-900/5 text-slate-900 dark:bg-white/10 dark:text-slate-100 dark:shadow-glow'
                    : 'text-slate-700 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10',
                )
              }
            >
              <Icon className="h-4 w-4" />
              <span className="mt-1">{item.label}</span>
            </NavLink>
          )
        })}
      </div>
    </div>
  )
}
