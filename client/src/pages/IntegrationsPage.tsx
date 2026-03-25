import { CheckCircle2, KeyRound, Plug, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassCard } from '../components/ui/GlassCard'
import { Button } from '../components/ui/Button'
import { cn } from '../utils/cn'

type Integration = {
  id: string
  name: string
  description: string
  status: 'connected' | 'available'
}

function randomSecret() {
  const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  return Array.from({ length: 32 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('')
}

export function IntegrationsPage() {
  const [items, setItems] = useState<Integration[]>([
    { id: 'slack', name: 'Slack', description: 'Push alerts to channels and DMs.', status: 'available' },
    { id: 'stripe', name: 'Stripe', description: 'Revenue events and billing metrics.', status: 'connected' },
    { id: 'github', name: 'GitHub', description: 'Deployment activity and change tracking.', status: 'available' },
    { id: 'webhook', name: 'Webhook', description: 'Send events to your internal systems.', status: 'connected' },
  ])

  const webhookSecret = useMemo(() => localStorage.getItem('saas.webhookSecret') ?? '', [])
  const [secret, setSecret] = useState(webhookSecret || randomSecret())

  const connect = (id: string) =>
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, status: 'connected' } : x)))

  const regenerate = () => {
    const s = randomSecret()
    setSecret(s)
    localStorage.setItem('saas.webhookSecret', s)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="font-heading text-2xl font-extrabold text-slate-900 dark:text-slate-100">Integrations</div>
          <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
            Connect external tools and route alerts to where your team works.
          </div>
        </div>
        <Button type="button">
          <Plus className="h-4 w-4" />
          Add Integration
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {items.map((i) => (
          <GlassCard key={i.id} className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-900/5 text-slate-900 dark:bg-white/10 dark:text-slate-100">
                  <Plug className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">{i.name}</div>
                  <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">{i.description}</div>
                </div>
              </div>
              <div
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-2 py-1 text-xs font-semibold',
                  i.status === 'connected'
                    ? 'border-positive/30 bg-positive/10 text-positive'
                    : 'border-slate-200/60 bg-white/70 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300',
                )}
              >
                {i.status === 'connected' ? <CheckCircle2 className="h-4 w-4" /> : null}
                {i.status === 'connected' ? 'Connected' : 'Available'}
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2">
              {i.status === 'connected' ? (
                <Button variant="secondary" type="button">
                  Manage
                </Button>
              ) : (
                <Button type="button" onClick={() => connect(i.id)}>
                  Connect
                </Button>
              )}
              <Button variant="ghost" type="button">
                Learn more
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Webhook Secret</div>
            <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              Use this secret to sign events sent to your systems.
            </div>
          </div>
          <Button variant="secondary" type="button" onClick={regenerate}>
            <KeyRound className="h-4 w-4" />
            Regenerate
          </Button>
        </div>
        <div className="mt-4 rounded-xl border border-slate-200/60 bg-white/70 px-4 py-3 font-mono text-sm text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-100">
          {secret}
        </div>
      </GlassCard>
    </div>
  )
}

