import { Search } from 'lucide-react'
import { Breadcrumbs } from './Breadcrumbs'
import { NotificationBell } from './NotificationBell'
import { ThemeToggle } from './ThemeToggle'
import { UserMenu } from './UserMenu'

export function TopNav() {
  return (
    <div className="sticky top-0 z-20 border-b border-slate-200/60 bg-white/70 backdrop-blur-glass dark:border-white/10 dark:bg-navy/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <div className="min-w-0">
          <Breadcrumbs />
          <div className="mt-2 hidden max-w-md items-center gap-2 rounded-xl border border-slate-200/60 bg-white/70 px-3 py-2 text-slate-900 md:flex dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
            <Search className="h-4 w-4 text-slate-500 dark:text-slate-400" />
            <input
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500 dark:placeholder:text-slate-500"
              placeholder="Search metrics, users, reports..."
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <NotificationBell />
          <UserMenu />
        </div>
      </div>
    </div>
  )
}
