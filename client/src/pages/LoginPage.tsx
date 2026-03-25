import { GitBranch, Globe } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthCard } from '../components/auth/AuthCard'
import { AuthLayout } from '../components/auth/AuthLayout'
import { Button } from '../components/ui/Button'
import { FloatingInput } from '../components/ui/FloatingInput'
import { Shake } from '../components/ui/Shake'
import { useAuth } from '../context/AuthContext'

export function LoginPage() {
  const { token, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = (location.state as { from?: string } | null)?.from ?? '/app'

  const [email, setEmail] = useState('admin@demo.tn')
  const [password, setPassword] = useState('Tounes123!')
  const [remember, setRemember] = useState(true)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({})

  const hasError = useMemo(() => Boolean(errors.email || errors.password || errors.form), [errors])

  useEffect(() => {
    if (token) navigate('/app', { replace: true })
  }, [token, navigate])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}

    if (!email.includes('@')) next.email = 'Enter a valid email.'
    if (password.length < 8) next.password = 'Password must be at least 8 characters.'
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    try {
      await login({ email, password })
      if (!remember) localStorage.removeItem('saas.token')
      navigate(from, { replace: true })
    } catch {
      setErrors({ form: 'Invalid credentials. Try the demo accounts (Tunisian demo users).' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        <AuthCard
          title="Welcome back"
          subtitle="Sign in to your analytics workspace with live AI insights."
        >
          <Shake active={hasError}>
            <form onSubmit={onSubmit} className="space-y-4">
              <FloatingInput label="Email" value={email} onChange={setEmail} autoComplete="email" error={errors.email} />
              <FloatingInput
                label="Password"
                type="password"
                value={password}
                onChange={setPassword}
                autoComplete="current-password"
                error={errors.password}
              />

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded border-white/20 bg-white/10 text-accent"
                  />
                  Remember me
                </label>
                <div className="text-sm text-slate-500 dark:text-slate-400">Demo: admin@demo.tn</div>
              </div>

              {errors.form ? <div className="text-sm text-alert">{errors.form}</div> : null}

              <Button type="submit" loading={loading} className="w-full">
                Sign in
              </Button>

              <div className="grid grid-cols-2 gap-3">
                <Button type="button" variant="secondary" className="w-full">
                  <Globe className="h-4 w-4" />
                  Google
                </Button>
                <Button type="button" variant="secondary" className="w-full">
                  <GitBranch className="h-4 w-4" />
                  GitHub
                </Button>
              </div>

              <div className="pt-2 text-center text-sm text-slate-700 dark:text-slate-300">
                New here?{' '}
                <Link to="/register" className="font-semibold text-slate-900 hover:text-accent dark:text-slate-100">
                  Create an account
                </Link>
              </div>
            </form>
          </Shake>
        </AuthCard>
      </div>
    </AuthLayout>
  )
}
