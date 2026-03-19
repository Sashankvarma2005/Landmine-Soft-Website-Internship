import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { reasons, services, technologies, testimonials } from '../data/siteData'
import { cn } from '../lib/cn'

function SectionTitle(props: { kicker?: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {props.kicker ? (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/40 px-3 py-1 text-xs font-semibold text-slate-200">
          <Sparkles size={14} className="text-cyan-300" />
          <span>{props.kicker}</span>
        </div>
      ) : null}
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
        {props.title}
      </h2>
      {props.subtitle ? (
        <p className="mt-3 text-pretty text-sm leading-6 text-slate-300 sm:text-base">
          {props.subtitle}
        </p>
      ) : null}
    </div>
  )
}

function Reveal(props: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: 'easeOut', delay: props.delay ?? 0 }}
      className={props.className}
    >
      {props.children}
    </motion.div>
  )
}

export function HomePage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <section className="relative overflow-hidden">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/40 px-3 py-1 text-xs font-semibold text-slate-200">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.65)]" />
                <span>Modern software for serious teams</span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
                We build trusted digital products—fast, secure, and beautifully engineered.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-slate-300">
                Landmine Soft is an IT services and product studio that helps startups and
                growing businesses ship web apps, mobile apps, and scalable backends with a
                clean, measurable delivery process.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link to="/contact" className="btn-primary">
                  Start a project <ArrowRight size={16} />
                </Link>
                <Link to="/services" className="btn-ghost">
                  Explore services
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {[
                  { k: '2–6 wks', v: 'Launch timelines' },
                  { k: '99.9%', v: 'Uptime mindset' },
                  { k: '1 team', v: 'Design + Dev' },
                ].map((s) => (
                  <div key={s.v} className="card p-4 text-left">
                    <div className="text-lg font-semibold text-slate-50">{s.k}</div>
                    <div className="mt-1 text-sm text-slate-300">{s.v}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal className="card relative overflow-hidden p-6">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-80"
                style={{
                  backgroundImage:
                    'radial-gradient(600px 280px at 20% 10%, rgba(34,211,238,0.22), transparent 60%), radial-gradient(560px 260px at 80% 20%, rgba(167,139,250,0.24), transparent 60%)',
                }}
              />
              <div className="relative">
                <div className="text-left text-sm font-semibold text-slate-50">
                  Delivery you can trust
                </div>
                <p className="mt-2 text-left text-sm leading-6 text-slate-300">
                  A simple, high-signal process that keeps stakeholders aligned and releases
                  predictable.
                </p>

                <div className="mt-6 grid gap-3">
                  {[
                    { title: 'Discovery', desc: 'Scope, risks, and success metrics.' },
                    { title: 'Design system', desc: 'UI kit + components you can extend.' },
                    { title: 'Build & QA', desc: 'Tests, performance checks, review loops.' },
                    { title: 'Launch & iterate', desc: 'Analytics, fixes, and roadmap delivery.' },
                  ].map((step, idx) => (
                    <div
                      key={step.title}
                      className={cn(
                        'flex items-start gap-3 rounded-xl border border-slate-800/70 bg-slate-950/30 p-4',
                        idx === 1 && 'shadow-[0_0_0_1px_rgba(34,211,238,0.15)]',
                      )}
                    >
                      <div className="mt-0.5 h-6 w-6 rounded-lg bg-cyan-300/15 text-cyan-200 grid place-items-center text-xs font-bold">
                        {idx + 1}
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-semibold text-slate-50">
                          {step.title}
                        </div>
                        <div className="mt-1 text-xs leading-5 text-slate-300">
                          {step.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <SectionTitle
          kicker="Services"
          title="What we do"
          subtitle="End-to-end delivery—from UX and UI to secure APIs and production-ready deployments."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {services.map(({ title, description, Icon }) => (
            <Reveal key={title} className="card p-6 text-left">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-slate-800/70 bg-slate-950/40">
                  <Icon size={18} className="text-cyan-200" />
                </div>
                <div>
                  <div className="text-lg font-semibold text-slate-50">{title}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
                </div>
              </div>
              <div className="mt-5">
                <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-cyan-100 ring-focus">
                  Learn more <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionTitle
          kicker="Why choose us"
          title="High standards. Low drama."
          subtitle="You get a senior approach to architecture, performance, and craft—without heavyweight bureaucracy."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ title, description, Icon }) => (
            <Reveal key={title} className="card p-6 text-left">
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-slate-800/70 bg-slate-950/40">
                <Icon size={18} className="text-violet-200" />
              </div>
              <div className="mt-4 text-base font-semibold text-slate-50">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionTitle
          kicker="Tech stack"
          title="Tools we love shipping with"
          subtitle="Battle-tested foundations that keep products flexible, secure, and fast."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map(({ name, Icon }) => (
            <Reveal key={name} className="card flex items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-slate-800/70 bg-slate-950/40">
                  <Icon size={18} className="text-slate-200" />
                </div>
                <div className="text-sm font-semibold text-slate-50">{name}</div>
              </div>
              <div className="text-xs text-slate-500">Production-ready</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionTitle
          kicker="Highlights"
          title="A few things we’re proud of"
          subtitle="Dummy showcase content—swap these with real case studies later."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            {
              title: 'Fintech dashboard',
              bullets: ['Role-based access', 'Realtime insights', 'WCAG-first UI'],
            },
            {
              title: 'Marketplace MVP',
              bullets: ['Payments + listings', 'Fast iteration loop', 'SEO landing pages'],
            },
            {
              title: 'Internal tooling',
              bullets: ['Automation workflows', 'Audit logs', 'Sane permissions'],
            },
          ].map((p) => (
            <Reveal key={p.title} className="card p-6 text-left">
              <div className="text-lg font-semibold text-slate-50">{p.title}</div>
              <ul className="mt-4 grid gap-2 text-sm text-slate-300">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="mt-0.5 text-cyan-200" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionTitle
          kicker="Testimonials"
          title="Trusted by ambitious teams"
          subtitle="Dummy feedback to demonstrate the layout and content presentation."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Reveal key={t.name} className="card p-6 text-left">
              <p className="text-sm leading-6 text-slate-200">“{t.quote}”</p>
              <div className="mt-5 border-t border-slate-800/70 pt-4">
                <div className="text-sm font-semibold text-slate-50">{t.name}</div>
                <div className="text-xs text-slate-400">{t.role}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="card relative overflow-hidden p-8 sm:p-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              'radial-gradient(800px 420px at 20% 20%, rgba(34,211,238,0.26), transparent 60%), radial-gradient(820px 420px at 90% 10%, rgba(167,139,250,0.24), transparent 60%)',
          }}
        />
        <div className="relative grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Ready to ship something great?
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
              Tell us what you’re building. We’ll respond with a clear plan, a timeline,
              and a realistic estimate.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                Contact us <ArrowRight size={16} />
              </Link>
              <Link to="/careers" className="btn-ghost">
                View careers
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

