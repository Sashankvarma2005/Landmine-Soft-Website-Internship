import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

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

const schema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email address.'),
  company: z.string().optional(),
  topic: z.enum(['project', 'quote', 'support', 'other'], {
    message: 'Please select a topic.',
  }),
  message: z.string().min(10, 'Please write a short message (min 10 characters).'),
})

type Values = z.infer<typeof schema>

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { topic: 'project' },
  })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 700))
    setSubmitted(true)
    reset({ name: '', email: '', company: '', topic: 'project', message: '' })
    setTimeout(() => setSubmitted(false), 2600)
  }

  return (
    <div className="space-y-12 sm:space-y-14">
      <section className="space-y-4">
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
          Contact
        </h1>
        <p className="max-w-3xl text-pretty text-base leading-7 text-slate-300">
          Share a bit about your goal and we’ll respond with next steps. This assignment
          uses UI-only form validation and a simulated submit state.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <Reveal>
          <div className="card lg:col-span-4 p-6 text-left">
            <div className="text-sm font-semibold text-cyan-200">Reach us</div>
            <div className="mt-4 grid gap-3 text-sm text-slate-300">
              <div className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 text-slate-400" />
                <span>hello@landminesoft.example</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 text-slate-400" />
                <span>+91 90000 00000</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 text-slate-400" />
                <span>Hyderabad, India (dummy address)</span>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-800/70 bg-slate-950/30 p-3">
              <div className="text-xs font-semibold text-slate-200">Map (optional)</div>
              <div className="mt-2 overflow-hidden rounded-xl border border-slate-800/70">
                <iframe
                  title="Map"
                  className="h-48 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=Hyderabad&output=embed"
                />
              </div>
              <div className="mt-2 text-xs text-slate-500">
                Dummy embed for UI purposes.
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="card lg:col-span-8 p-7">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="text-left">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="name">
                    Name
                  </label>
                  <input id="name" className="input" {...register('name')} />
                  {errors.name ? (
                    <div className="error">{errors.name.message}</div>
                  ) : (
                    <div className="helper">How should we address you?</div>
                  )}
                </div>
                <div>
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
                    <div className="helper">We’ll reply within 1–2 business days.</div>
                  )}
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="company">
                    Company (optional)
                  </label>
                  <input id="company" className="input" {...register('company')} />
                  <div className="helper">Helps us tailor the response.</div>
                </div>
                <div>
                  <label className="label" htmlFor="topic">
                    Topic
                  </label>
                  <select id="topic" className="input" {...register('topic')}>
                    <option value="project">New project</option>
                    <option value="quote">Request a quote</option>
                    <option value="support">Support</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.topic ? (
                    <div className="error">{errors.topic.message}</div>
                  ) : (
                    <div className="helper">Choose the closest match.</div>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label className="label" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  className="input min-h-32 resize-y"
                  placeholder="What are you trying to build or improve?"
                  {...register('message')}
                />
                {errors.message ? (
                  <div className="error">{errors.message.message}</div>
                ) : (
                  <div className="helper">
                    Include timeline, scope, and success metrics if you have them.
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button className="btn-primary" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending…' : 'Send message'}
                </button>
                {submitted ? (
                  <span className="text-sm font-semibold text-emerald-200">
                    Message sent (UI)
                  </span>
                ) : (
                  <span className="text-xs text-slate-500">
                    This form is UI-only for the assignment.
                  </span>
                )}
              </div>
            </form>
          </div>
        </Reveal>
      </section>
    </div>
  )
}

