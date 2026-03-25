import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { MobileTabBar } from './MobileTabBar'
import { Sidebar } from './Sidebar'
import { TopNav } from './TopNav'

export function AppShell() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="theme-animated min-h-[100svh] bg-light text-slate-900 dark:bg-navy dark:text-slate-200">
      <div className="flex min-h-[100svh]">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />

        <div className="min-w-0 flex-1">
          <TopNav />
          <main className="relative mx-auto max-w-7xl px-4 pb-24 pt-6 md:px-6 md:pb-10">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.16),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(16,185,129,0.10),transparent_55%),radial-gradient(circle_at_40%_90%,rgba(244,63,94,0.10),transparent_55%)]" />
            <Outlet />
          </main>
        </div>
      </div>
      <MobileTabBar />
    </div>
  )
}
