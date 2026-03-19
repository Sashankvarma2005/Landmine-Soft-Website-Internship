import { motion } from 'framer-motion'
import { Briefcase, MapPin, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { jobs } from '../data/siteData'

function Reveal(props: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: 'easeOut', delay: props.delay ?? 0 }}
    >
      {props.children}
    </motion.div>
  )
}

const applySchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name.'),
  email: z.string().email('Please enter a valid email address.'),
  role: z.string().min(2, 'Please choose a role.'),
  link: z
    .string()
    .min(3, 'Add a portfolio / GitHub / LinkedIn link.')
    .refine((v) => /^https?:\/\//i.test(v), 'Link should start with http(s)://'),
  message: z.string().min(10, 'Tell us a bit about yourself (min 10 characters).'),
})

type ApplyValues = z.infer<typeof applySchema>

export function CareersPage() {
  const [submitted, setSubmitted] = useState(false)
  const roles = useMemo(() => jobs.map((j) => j.title), [])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ApplyValues>({ resolver: zodResolver(applySchema) })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 650))
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 2400)
  }

  return (
    <div className="space-y-12 sm:space-y-14">
      <section className="space-y-4">
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
          Careers
        </h1>
        <p className="max-w-3xl text-pretty text-base leading-7 text-slate-300">
          We’re building a culture that values clarity, ownership, and craft. If you like
          shipping quality work without chaos, you’ll feel at home here.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {[
          {
            title: 'Work that ships',
            body: 'You’ll contribute to real features and learn how production systems are built.',
            Icon: Sparkles,
          },
          {
            title: 'Mentorship & reviews',
            body: 'Lightweight reviews focused on growth, not gatekeeping.',
            Icon: Briefcase,
          },
          {
            title: 'Remote-friendly',
            body: 'Async-first collaboration with clear goals and respectful communication.',
            Icon: MapPin,
          },
        ].map((c, i) => (
          <Reveal key={c.title} delay={i * 0.03}>
            <div className="card p-6 text-left">
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-slate-800/70 bg-slate-950/40">
                <c.Icon size={18} className="text-cyan-200" />
              </div>
              <div className="mt-4 text-base font-semibold text-slate-50">{c.title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-300">{c.body}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="space-y-6">
        <div>
          <div className="text-sm font-semibold text-cyan-200">Open positions</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
            Join the team
          </h2>
        </div>

        <div className="grid gap-4">
          {jobs.map((j, i) => (
            <Reveal key={j.title} delay={i * 0.03}>
              <div className="card p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="text-left">
                    <div className="text-lg font-semibold text-slate-50">{j.title}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={14} />
                        {j.location}
                      </span>
                      <span className="rounded-full border border-slate-800/80 bg-slate-900/40 px-2 py-0.5">
                        {j.level}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {j.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-slate-800/80 bg-slate-900/40 px-3 py-1 text-xs font-semibold text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="card p-7">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 text-left">
            <div className="text-sm font-semibold text-violet-200">Apply</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
              Tell us about you
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              This form is UI-only for the assignment, with validation feedback and a
              “submitted” state.
            </p>
          </div>

          <form
            className="lg:col-span-7"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="text-left">
                <label className="label" htmlFor="fullName">
                  Full name
                </label>
                <input id="fullName" className="input" {...register('fullName')} />
                {errors.fullName ? (
                  <div className="error">{errors.fullName.message}</div>
                ) : (
                  <div className="helper">Use your legal or preferred name.</div>
                )}
              </div>
              <div className="text-left">
                <label className="label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  className="input"
                  type="email"
                  autoComplete="email"
                  {...register('email')}
                />
                {errors.email ? (
                  <div className="error">{errors.email.message}</div>
                ) : (
                  <div className="helper">We’ll only use this to contact you.</div>
                )}
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="text-left">
                <label className="label" htmlFor="role">
                  Role
                </label>
                <select id="role" className="input" defaultValue="" {...register('role')}>
                  <option value="" disabled>
                    Select a role
                  </option>
                  {roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                {errors.role ? (
                  <div className="error">{errors.role.message}</div>
                ) : (
                  <div className="helper">Pick the closest match.</div>
                )}
              </div>
              <div className="text-left">
                <label className="label" htmlFor="link">
                  Portfolio / GitHub / LinkedIn
                </label>
                <input
                  id="link"
                  className="input"
                  placeholder="https://..."
                  inputMode="url"
                  {...register('link')}
                />
                {errors.link ? (
                  <div className="error">{errors.link.message}</div>
                ) : (
                  <div className="helper">A single link is enough.</div>
                )}
              </div>
            </div>

            <div className="mt-4 text-left">
              <label className="label" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                className="input min-h-28 resize-y"
                placeholder="What are you excited to build?"
                {...register('message')}
              />
              {errors.message ? (
                <div className="error">{errors.message.message}</div>
              ) : (
                <div className="helper">A short note is perfect.</div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="submit" className="btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting…' : 'Apply now'}
              </button>
              {submitted ? (
                <span className="text-sm font-semibold text-emerald-200">
                  Submitted (UI)
                </span>
              ) : (
                <span className="text-xs text-slate-500">
                  No backend wired for this assignment.
                </span>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}

