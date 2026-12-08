import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthHero from '../../components/AuthHero.jsx'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="grid min-h-screen bg-surface md:grid-cols-2">
      <AuthHero
        city="Siwa"
        temperature="22°C"
        mood="Desert Calm"
        tip="A private sunset safari through the Great Sand Sea"
        tipPlace="Siwa Oasis, Western Desert"
        tipPrice="$32/day"
      />

      <div className="flex flex-col justify-center px-6 py-10 md:px-16">
        <div className="mx-auto w-full max-w-md">
          {!submitted ? (
            <>
              <Link to="/login" className="mb-8 inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:text-primary-ink">
                <span className="msym text-[18px]">arrow_back</span>
                Back to Login
              </Link>
<br />
              <span className="eyebrow text-primary">Account recovery</span>
              <h1 className="mt-2 text-3xl font-extrabold text-primary-ink">Forgot Password?</h1>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                No worries. Enter the email address connected to your account and we’ll help you get back on your journey.
              </p>

              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-ink-soft">Email Address</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </label>

                <button className="btn-primary w-full justify-center">
                  Send Reset Link <span className="msym text-[18px]">arrow_forward</span>
                </button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-container text-primary">
                <span className="msym text-[30px]">mark_email_read</span>
              </div>
              <span className="eyebrow mt-6 block text-primary">Check your inbox</span>
              <h1 className="mt-2 text-3xl font-extrabold text-primary-ink">Reset link sent!</h1>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
                If an account exists for <span className="font-bold text-ink">{email}</span>, you’ll receive instructions to reset your password.
              </p>
              <Link to="/login" className="btn-primary mt-8 justify-center">
                Back to Login <span className="msym text-[18px]">arrow_forward</span>
              </Link>
              <button type="button" onClick={() => setSubmitted(false)} className="mt-5 text-sm font-semibold text-primary hover:text-primary-ink ps-10">
                Try another email
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
