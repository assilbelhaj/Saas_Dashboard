import { useEffect, useMemo, useState } from 'react'
import { GlassCard } from '../components/ui/GlassCard'
import { Table } from '../components/ui/Table'
import { Button } from '../components/ui/Button'
import { api } from '../services/api'
import { timeAgo } from '../utils/time'

type UserRow = {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
  createdAt: string
}

export function UsersPage() {
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState<UserRow[]>([])

  const load = async () => {
    const { data } = await api.get<{ users: UserRow[] }>('/admin/users')
    setUsers(data.users)
  }

  useEffect(() => {
    let active = true
    ;(async () => {
      setLoading(true)
      try {
        await load()
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  const columns = useMemo(
    () => [
      { key: 'user', header: 'User' },
      { key: 'role', header: 'Role' },
      { key: 'created', header: 'Created', className: 'text-right' },
    ],
    [],
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="font-heading text-2xl font-extrabold text-slate-900 dark:text-slate-100">Users</div>
          <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">Admin-only user management and roles.</div>
        </div>
        <Button variant="secondary" type="button" onClick={() => load()}>
          Refresh
        </Button>
      </div>

      <GlassCard className="p-6">
        <Table
          columns={columns}
          rows={(users.length ? users : loading ? Array.from({ length: 6 }).map((_, i) => ({ id: String(i), name: '—', email: '—', role: 'user' as const, createdAt: new Date().toISOString() })) : []).map((u) => ({
            user: (
              <div>
                <div className="font-semibold text-slate-900 dark:text-slate-100">{u.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{u.email}</div>
              </div>
            ),
            role: (
              <div className={u.role === 'admin' ? 'font-semibold text-accent' : 'font-semibold text-slate-700 dark:text-slate-300'}>
                {u.role.toUpperCase()}
              </div>
            ),
            created: <div className="text-right text-slate-500 dark:text-slate-400">{timeAgo(u.createdAt)}</div>,
          }))}
        />
      </GlassCard>
    </div>
  )
}

