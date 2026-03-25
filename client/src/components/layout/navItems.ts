import { Bell, Brain, LayoutDashboard, Plug, ScrollText, Settings, Shield, Table2 } from 'lucide-react'

export const navItems = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/ai', label: 'AI Insights', icon: Brain },
  { to: '/app/reports', label: 'Reports', icon: Table2 },
  { to: '/app/alerts', label: 'Alerts', icon: Bell },
  { to: '/app/audit', label: 'Audit Log', icon: ScrollText },
  { to: '/app/integrations', label: 'Integrations', icon: Plug },
  { to: '/app/users', label: 'Users', icon: Shield },
  { to: '/app/settings', label: 'Settings', icon: Settings },
] as const
