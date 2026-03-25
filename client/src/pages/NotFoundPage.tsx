import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="min-h-[70svh]">
      <div className="mx-auto grid max-w-5xl items-center gap-10 rounded-xl2 border border-slate-200/60 bg-white/70 p-8 shadow-[0_12px_40px_rgba(2,6,23,0.18)] backdrop-blur-glass dark:border-white/10 dark:bg-white/[0.04] dark:shadow-glow md:grid-cols-2 md:p-10">
        <div>
          <div className="font-heading text-3xl font-extrabold text-slate-900 dark:text-slate-100">404</div>
          <div className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">This page drifted into the void.</div>
          <div className="mt-3 text-sm text-slate-700 dark:text-slate-300">
            The route you tried to open doesn’t exist. Head back to the dashboard and keep shipping.
          </div>
          <div className="mt-8 flex items-center gap-3">
            <Link to="/app">
              <Button>Go to Dashboard</Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary">Login</Button>
            </Link>
          </div>
        </div>
        <div className="relative">
          <svg viewBox="0 0 520 360" className="h-full w-full">
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="rgba(59,130,246,0.55)" />
                <stop offset="1" stopColor="rgba(16,185,129,0.25)" />
              </linearGradient>
              <linearGradient id="g2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="rgba(244,63,94,0.45)" />
                <stop offset="1" stopColor="rgba(59,130,246,0.20)" />
              </linearGradient>
            </defs>
            <rect x="20" y="30" width="480" height="280" rx="26" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
            <path d="M70 240 C150 160, 210 280, 290 200 S430 190, 450 150" fill="none" stroke="url(#g1)" strokeWidth="8" strokeLinecap="round" />
            <circle cx="150" cy="190" r="10" fill="rgba(59,130,246,0.9)" />
            <circle cx="290" cy="200" r="10" fill="rgba(16,185,129,0.9)" />
            <circle cx="450" cy="150" r="10" fill="rgba(244,63,94,0.9)" />
            <path d="M110 110 C150 70, 210 70, 250 110 S340 150, 390 110" fill="none" stroke="url(#g2)" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
            <text x="70" y="82" fontFamily="Plus Jakarta Sans, Inter, system-ui" fontSize="18" fill="rgba(226,232,240,0.9)">
              Lost signal
            </text>
            <text x="70" y="108" fontFamily="Inter, system-ui" fontSize="12" fill="rgba(148,163,184,0.95)">
              Try a known route
            </text>
          </svg>
          <div className="absolute -left-6 -top-6 h-28 w-28 rounded-full bg-accent/20 blur-2xl" />
          <div className="absolute -bottom-6 -right-6 h-28 w-28 rounded-full bg-positive/15 blur-2xl" />
        </div>
      </div>
    </div>
  )
}
