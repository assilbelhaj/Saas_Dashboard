import { ChevronRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const map: Record<string, string> = {
  '/app': 'Dashboard',
  '/app/ai': 'AI Insights',
  '/app/reports': 'Reports',
  '/app/alerts': 'Alerts',
  '/app/audit': 'Audit Log',
  '/app/integrations': 'Integrations',
  '/app/users': 'Users',
  '/app/settings': 'Settings',
}

export function Breadcrumbs() {
  const { pathname } = useLocation()

  const label = map[pathname]
  if (!label) return null

  return (
    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
      <Link to="/app" className="hover:text-slate-900 dark:hover:text-slate-200">
        Home
      </Link>
      <ChevronRight className="h-3.5 w-3.5" />
      <span className="font-medium text-slate-900 dark:text-slate-200">{label}</span>
    </div>
  )
}
