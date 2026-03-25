import { UploadCloud } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassCard } from '../components/ui/GlassCard'
import { Button } from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const AVATAR_KEY = 'saas.avatar'
const PREFS_KEY = 'saas.prefs'

export function SettingsPage() {
  const { user } = useAuth()
  const { theme, toggle } = useTheme()
  const fileRef = useRef<HTMLInputElement | null>(null)

  const [avatar, setAvatar] = useState<string | null>(() => localStorage.getItem(AVATAR_KEY))
  const [prefs, setPrefs] = useState(() => {
    const raw = localStorage.getItem(PREFS_KEY)
    if (!raw) return { system: true, ai: true, activity: true }
    try {
      return JSON.parse(raw) as { system: boolean; ai: boolean; activity: boolean }
    } catch {
      return { system: true, ai: true, activity: true }
    }
  })

  useEffect(() => {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
  }, [prefs])

  const roleBadge = useMemo(
    () =>
      user?.role === 'admin'
        ? 'bg-accent/15 text-accent border-accent/30'
        : 'bg-slate-900/5 text-slate-900 border-slate-200/60 dark:bg-white/10 dark:text-slate-200 dark:border-white/10',
    [user?.role],
  )

  if (!user) return null

  return (
    <div className="space-y-6">
      <div>
        <div className="font-heading text-2xl font-extrabold text-slate-900 dark:text-slate-100">Settings</div>
        <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">Manage your profile, theme, and notification preferences.</div>
      </div>

      <GlassCard className="p-6">
        <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Profile</div>
        <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-start">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 overflow-hidden rounded-xl bg-white/10">
              {avatar ? <img src={avatar} alt="Avatar" className="h-full w-full object-cover" /> : null}
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{user.name}</div>
              <div className="text-sm text-slate-700 dark:text-slate-300">{user.email}</div>
              <div className={`mt-2 inline-flex items-center rounded-full border px-2 py-1 text-xs font-semibold ${roleBadge}`}>
                {user.role.toUpperCase()}
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (!file) return
                const reader = new FileReader()
                reader.onload = () => {
                  const result = String(reader.result)
                  setAvatar(result)
                  localStorage.setItem(AVATAR_KEY, result)
                }
                reader.readAsDataURL(file)
              }}
            />
            <Button
              variant="secondary"
              onClick={() => fileRef.current?.click()}
              className="w-full md:w-fit"
              type="button"
            >
              <UploadCloud className="h-4 w-4" />
              Upload avatar
            </Button>
            <div className="text-xs text-slate-500 dark:text-slate-400">PNG/JPG. Stored locally for demo purposes.</div>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="p-6">
        <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Theme</div>
        <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">Dark mode is default, with smooth animated transitions.</div>
        <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="rounded-xl border border-slate-200/60 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Preview</div>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-accent/30" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{theme === 'dark' ? 'Dark' : 'Light'} theme</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">300ms color transition</div>
              </div>
            </div>
          </div>
          <Button onClick={toggle} type="button">
            Toggle theme
          </Button>
        </div>
      </GlassCard>

      <GlassCard className="p-6">
        <div className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">Notifications</div>
        <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">Choose which categories should trigger alerts.</div>
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          {(
            [
              ['system', 'System'],
              ['ai', 'AI Alerts'],
              ['activity', 'User Activity'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="flex items-center justify-between rounded-xl border border-slate-200/60 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-white/5">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{label}</div>
              <input
                type="checkbox"
                checked={prefs[key]}
                onChange={(e) => setPrefs((p) => ({ ...p, [key]: e.target.checked }))}
                className="h-4 w-4 rounded border-white/20 bg-white/10 text-accent"
              />
            </label>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-end">
          <Button variant="secondary" type="button" onClick={() => setPrefs({ system: true, ai: true, activity: true })}>
            Reset defaults
          </Button>
        </div>
      </GlassCard>
    </div>
  )
}
