import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState } from 'react'
import { AuthShell } from '../components/auth/AuthShell'

const schema = z
  .object({
    fullName: z.string().min(2, 'Enter your full name.'),
    email: z.string().email('Enter a valid email.'),
    password: z.string().min(6, 'Password must be at least 6 characters.'),
    confirmPassword: z.string().min(6, 'Please confirm your password.'),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  })

type Values = z.infer<typeof schema>

export function RegisterPage() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 700))
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2400)
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="A clean register screen with spacing, validation UI, and a simulated submit state."
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>
            Already have an account?{' '}
            <Link className="font-semibold text-cyan-200 hover:text-cyan-100 ring-focus" to="/login">
              Login
            </Link>
          </span>
          <Link className="text-slate-400 hover:text-slate-200 ring-focus" to="/privacy">
            Privacy
          </Link>
        </div>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="text-left">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="fullName">
              Full name
            </label>
            <input
              id="fullName"
              className="input"
              autoComplete="name"
              placeholder="Your name"
              {...register('fullName')}
            />
            {errors.fullName ? (
              <div className="error">{errors.fullName.message}</div>
            ) : (
              <div className="helper">What should we call you?</div>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="label" htmlFor="email">
              Email address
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
              <div className="helper">We’ll never share your email.</div>
            )}
          </div>

          <div>
            <label className="label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              className="input"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              {...register('password')}
            />
            {errors.password ? (
              <div className="error">{errors.password.message}</div>
            ) : (
              <div className="helper">At least 6 characters.</div>
            )}
          </div>

          <div>
            <label className="label" htmlFor="confirmPassword">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              className="input"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              {...register('confirmPassword')}
            />
            {errors.confirmPassword ? (
              <div className="error">{errors.confirmPassword.message}</div>
            ) : (
              <div className="helper">Repeat your password.</div>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button className="btn-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating…' : 'Register'}
          </button>
          {submitted ? (
            <span className="text-sm font-semibold text-emerald-200">
              Account created (UI)
            </span>
          ) : (
            <span className="text-xs text-slate-500">UI only — no backend.</span>
          )}
        </div>
      </form>
    </AuthShell>
  )
}

