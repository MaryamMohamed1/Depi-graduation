import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthHero from '../../components/AuthHero.jsx'
import { api, demoSession, isLoggedIn, saveSession } from '../../lib/api.js'

export default function Login() {
  const [role, setRole] = useState('traveler')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  // Already logged in (from an earlier visit)? Go straight into the app.
  useEffect(() => {
    if (isLoggedIn()) navigate('/home', { replace: true })
  }, [navigate])

  // Ask the backend to log in. On the live demo there is no backend, so we
  // simply open the profile page instead (demo mode).
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    const result = await api.login({ email, password })
    setBusy(false)
    if (result === null) {
      // no backend running (the live demo): still treat the visitor as logged in
      demoSession()
      return navigate('/home')
    }
    if (result.error) return setError(result.error)
    saveSession(result)
    navigate('/home')
  }

  return (
    <div className="grid min-h-screen bg-surface md:grid-cols-2">
      <AuthHero
        city="Luxor"
        temperature="25°C"
        mood="Twilight Magic"
        tip="Private evening Luxor temple tour + Karnak light show"
        tipPlace="Luxor Temple, Upper Egypt"
        tipPrice="$38/day"
      />

      {/* ---------- FORM ---------- */}
      <div className="flex flex-col justify-center px-6 py-10 md:px-16">
        <div className="mx-auto w-full max-w-md">
          <span className="eyebrow text-primary">Welcome back</span>
          <h1 className="mt-2 text-3xl font-extrabold text-primary-ink">Welcome Back!</h1>
          <p className="mt-1 text-sm text-ink-soft">Login to continue your journey</p>

          {/* account type */}
          <div className="mt-6 grid grid-cols-2 gap-2">
            <button
              onClick={() => setRole('traveler')}
              className={
                'flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition ' +
                (role === 'traveler'
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-muted2 bg-card text-ink-soft')
              }
            >
              <span className="msym text-[18px]">public</span> Traveler
            </button>
            <button
              onClick={() => setRole('guide')}
              className={
                'flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition ' +
                (role === 'guide'
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-muted2 bg-card text-ink-soft')
              }
            >
              <span className="msym text-[18px]">explore</span> Local Guide
            </button>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-soft">Email Address</span>
              <input
                type="email"
                placeholder="you@example.com"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-soft">Password</span>
              <input
                type="password"
                placeholder="••••••••"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-ink-soft">
                <input type="checkbox" className="h-4 w-4 accent-primary" /> Remember me
              </label>
              <Link to="/forgot-password" className="font-semibold text-primary">
                Forgot Password?
              </Link>
            </div>

            {error && <p className="rounded-lg bg-danger/10 px-3 py-2 text-xs font-semibold text-danger">{error}</p>}

            <button className="btn-primary w-full justify-center" disabled={busy}>
              {busy ? 'Signing in…' : 'Login'} <span className="msym text-[18px]">arrow_forward</span>
            </button>
            <p className="text-center text-[11px] text-ink-muted">
              Demo only: use dummy data and never type a real password. On the live site any email and password opens the app.
            </p>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-ink-muted">
            <span className="h-px flex-1 bg-muted2" /> or continue with <span className="h-px flex-1 bg-muted2" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="btn-soft justify-center">Continue with Google</button>
            <button className="btn-soft justify-center">Continue with Facebook</button>
          </div>

          <p className="mt-8 text-center text-sm text-ink-soft">
            New here?{' '}
            <Link to="/signup" className="font-bold text-primary">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
