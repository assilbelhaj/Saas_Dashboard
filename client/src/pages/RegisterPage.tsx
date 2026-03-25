import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthCard } from '../components/auth/AuthCard'
import { AuthLayout } from '../components/auth/AuthLayout'
import { Button } from '../components/ui/Button'
import { FloatingInput } from '../components/ui/FloatingInput'
import { Shake } from '../components/ui/Shake'
import { useAuth } from '../context/AuthContext'
import type { Role } from '../types'

export function RegisterPage() {
  const { token, register } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role>('user')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<{
    name?: string
    email?: string
    password?: string
    confirm?: string
    form?: string
  }>({})

  const hasError = useMemo(
    () => Boolean(errors.name || errors.email || errors.password || errors.confirm || errors.form),
    [errors],
  )

  useEffect(() => {
    if (token) navigate('/app', { replace: true })
  }, [token, navigate])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}

    if (name.trim().length < 2) next.name = 'Name must be at least 2 characters.'
    if (!email.includes('@')) next.email = 'Enter a valid email.'
    if (password.length < 8) next.password = 'Password must be at least 8 characters.'
    if (confirm !== password) next.confirm = 'Passwords do not match.'
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    try {
      await register({ name: name.trim(), email, password, role })
      navigate('/app', { replace: true })
    } catch {
      setErrors({ form: 'Registration failed. Try another email.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        <AuthCard title="Create your account" subtitle="Spin up an AI-ready workspace in seconds.">
          <Shake active={hasError}>
            <form onSubmit={onSubmit} className="space-y-4">
              <FloatingInput label="Full name" value={name} onChange={setName} autoComplete="name" error={errors.name} />
              <FloatingInput label="Email" value={email} onChange={setEmail} autoComplete="email" error={errors.email} />
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 focus-within:border-accent/60 focus-within:bg-white/10">
                    <div className="text-xs font-semibold text-slate-300">Role</div>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as Role)}
                      className="mt-2 w-full bg-transparent text-sm text-slate-100 outline-none"
                    >
                      <option value="user" className="bg-navy">
                        User
                      </option>
                      <option value="admin" className="bg-navy">
                        Admin
                      </option>
                    </select>
                  </div>
                </label>
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="text-xs font-semibold text-slate-300">Access</div>
                  <div className="mt-2 text-sm text-slate-100">{role === 'admin' ? 'Full' : 'Standard'}</div>
                </div>
              </div>
              <FloatingInput
                label="Password"
                type="password"
                value={password}
                onChange={setPassword}
                autoComplete="new-password"
                error={errors.password}
              />
              <FloatingInput
                label="Confirm password"
                type="password"
                value={confirm}
                onChange={setConfirm}
                autoComplete="new-password"
                error={errors.confirm}
              />

              {errors.form ? <div className="text-sm text-alert">{errors.form}</div> : null}

              <Button type="submit" loading={loading} className="w-full">
                Create account
              </Button>

              <div className="pt-2 text-center text-sm text-slate-300">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-slate-100 hover:text-accent">
                  Sign in
                </Link>
              </div>
            </form>
          </Shake>
        </AuthCard>
      </div>
    </AuthLayout>
  )
}

