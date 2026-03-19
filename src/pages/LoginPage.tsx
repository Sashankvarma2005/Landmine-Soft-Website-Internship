import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState } from 'react'
import { AuthShell } from '../components/auth/AuthShell'

const schema = z.object({
  email: z.string().email('Enter a valid email.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
})

type Values = z.infer<typeof schema>

export function LoginPage() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 650))
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2200)
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to your account. This is a clean UI demo with validation feedback."
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>
            New here?{' '}
            <Link className="font-semibold text-cyan-200 hover:text-cyan-100 ring-focus" to="/register">
              Create an account
            </Link>
          </span>
          <Link className="text-slate-400 hover:text-slate-200 ring-focus" to="/contact">
            Need help?
          </Link>
        </div>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="text-left">
        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            className="input"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            {...register('email')}
          />
          {errors.email ? (
            <div className="error">{errors.email.message}</div>
          ) : (
            <div className="helper">Use the email you registered with.</div>
          )}
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-3">
            <label className="label" htmlFor="password">
              Password
            </label>
            <a className="text-xs text-slate-400 hover:text-slate-200 ring-focus" href="#">
              Forgot password?
            </a>
          </div>
          <input
            id="password"
            className="input"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            {...register('password')}
          />
          {errors.password ? (
            <div className="error">{errors.password.message}</div>
          ) : (
            <div className="helper">Minimum 6 characters.</div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button className="btn-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in…' : 'Login'}
          </button>
          {submitted ? (
            <span className="text-sm font-semibold text-emerald-200">Logged in (UI)</span>
          ) : (
            <span className="text-xs text-slate-500">UI only — no backend.</span>
          )}
        </div>
      </form>
    </AuthShell>
  )
}

