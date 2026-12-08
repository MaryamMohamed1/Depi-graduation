import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthHero from '../../components/AuthHero.jsx'
import { api, demoSession, saveSession } from '../../lib/api.js'

export default function Signup() {
  const [role, setRole] = useState('traveler')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  // Create the account on the backend. Without a backend (the live demo)
  // we just open the profile page so the flow can still be clicked through.
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    const result = await api.signup({ name, email, password })
    setBusy(false)
    if (result === null) {
      // no backend running (the live demo): still treat the visitor as logged in
      demoSession(name)
      return navigate('/home')
    }
    if (result.error) return setError(result.error)
    saveSession(result)
    navigate('/home')
  }

  return (
    <div className="grid min-h-screen bg-surface md:grid-cols-2">
      <AuthHero
        city="Dahab"
        temperature="27°C"
        mood="Coastal Breeze"
        tip="Guided coral reef snorkeling + Bedouin canyon dinner"
        tipPlace="Blue Hole Coast, Dahab"
        tipPrice="$40/day"
      />

      <div className="flex flex-col justify-center px-6 py-10 md:px-16">
        <div className="mx-auto w-full max-w-md">
          <span className="eyebrow text-primary">Join Guider</span>
          <h1 className="mt-2 text-3xl font-extrabold text-primary-ink">Create Your Account</h1>
          <p className="mt-1 text-sm text-ink-soft">Start your unforgettable journey across Egypt</p>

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
              <span className="mb-1 block text-xs font-semibold text-ink-soft">Full Name</span>
              <input
                type="text"
                placeholder="Mariam Soliman"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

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
                minLength={8}
                required
              />
              <span className="mt-1 block text-xs text-ink-muted">At least 8 characters with a number or symbol</span>
            </label>

            <label className="flex items-start gap-2 text-sm text-ink-soft">
              <input type="checkbox" className="mt-0.5 h-4 w-4 accent-primary" />
              <span>
                I agree to Guider's <span className="font-semibold text-primary">Terms of Service</span> and{' '}
                <span className="font-semibold text-primary">Privacy Policy</span>
              </span>
            </label>

            {error && <p className="rounded-lg bg-danger/10 px-3 py-2 text-xs font-semibold text-danger">{error}</p>}

            <button className="btn-primary w-full justify-center" disabled={busy}>
              {busy ? 'Creating account…' : 'Create Account'} <span className="msym text-[18px]">arrow_forward</span>
            </button>
            <p className="text-center text-[11px] text-ink-muted">
              Demo only: use dummy data and never type a real password. On the live site any email and password creates a demo session.
            </p>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-ink-muted">
            <span className="h-px flex-1 bg-muted2" /> or sign up with <span className="h-px flex-1 bg-muted2" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="btn-soft justify-center">Sign up with Google</button>
            <button className="btn-soft justify-center">Sign up with Facebook</button>
          </div>

          <p className="mt-8 text-center text-sm text-ink-soft">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-primary">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}