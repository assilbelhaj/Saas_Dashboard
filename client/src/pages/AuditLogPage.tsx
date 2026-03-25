import { useEffect, useState } from 'react'
import { GlassCard } from '../components/ui/GlassCard'
import { Table } from '../components/ui/Table'
import { Button } from '../components/ui/Button'
import { api } from '../services/api'
import { timeAgo } from '../utils/time'

type AuditEvent = {
  id: string
  actorName: string
  actorEmail: string
  action: string
  createdAt: string
}

export function AuditLogPage() {
  const [loading, setLoading] = useState(true)
  const [cursor, setCursor] = useState<string | null>(null)
  const [items, setItems] = useState<AuditEvent[]>([])

  const load = async (mode: 'replace' | 'append') => {
    const qs = new URLSearchParams()
    qs.set('limit', '20')
    if (mode === 'append' && cursor) qs.set('cursor', cursor)

    const { data } = await api.get<{ items: AuditEvent[]; nextCursor: string | null }>(`/audit?${qs}`)
    setCursor(data.nextCursor)
    setItems((prev) => (mode === 'replace' ? data.items : [...prev, ...data.items]))
  }

  useEffect(() => {
    let active = true
    ;(async () => {
      setLoading(true)
      try {
        await load('replace')
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <div className="font-heading text-2xl font-extrabold text-slate-900 dark:text-slate-100">Audit Log</div>
        <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
          Track key events across authentication, settings, and reporting.
        </div>
      </div>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Recent Events</div>
          <Button
            variant="secondary"
            type="button"
            onClick={() => {
              setCursor(null)
              setItems([])
              setLoading(true)
              load('replace').finally(() => setLoading(false))
            }}
          >
            Refresh
          </Button>
        </div>

        <div className="mt-5">
          <Table
            columns={[
              { key: 'actor', header: 'Actor' },
              { key: 'action', header: 'Action' },
              { key: 'time', header: 'Time', className: 'text-right' },
            ]}
            rows={(items.length ? items : loading ? Array.from({ length: 6 }).map((_, i) => ({ id: String(i), actorName: '—', actorEmail: '—', action: '—', createdAt: new Date().toISOString() })) : []).map((e) => ({
              actor: (
                <div>
                  <div className="font-semibold">{e.actorName}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{e.actorEmail}</div>
                </div>
              ),
              action: <div className="text-slate-900 dark:text-slate-200">{e.action}</div>,
              time: <div className="text-right text-slate-500 dark:text-slate-400">{timeAgo(e.createdAt)}</div>,
            }))}
          />
        </div>

        <div className="mt-4 flex items-center justify-end">
          <Button
            variant="secondary"
            type="button"
            disabled={!cursor}
            onClick={() => load('append')}
          >
            Load more
          </Button>
        </div>
      </GlassCard>
    </div>
  )
}

