import { HeartHandshake, Lightbulb, Target, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import { team } from '../data/siteData'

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

export function AboutPage() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <section className="space-y-4">
        <Reveal>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
            About Landmine Soft
          </h1>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="max-w-3xl text-pretty text-base leading-7 text-slate-300">
            We’re a small, high-ownership team building software that feels premium,
            performs reliably, and scales without painful rewrites. Our culture is simple:
            be honest, ship quality, and keep the work human.
          </p>
        </Reveal>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <div className="card p-7 text-left">
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-slate-800/70 bg-slate-950/40">
                <Target size={18} className="text-cyan-200" />
              </div>
              <div>
                <div className="text-lg font-semibold text-slate-50">Our mission</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Help teams deliver modern products with confidence—through strong
                  engineering, excellent UX, and a process that turns ambiguity into momentum.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="card p-7 text-left">
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-slate-800/70 bg-slate-950/40">
                <Lightbulb size={18} className="text-violet-200" />
              </div>
              <div>
                <div className="text-lg font-semibold text-slate-50">Our vision</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Build a world where software is calm, secure, and delightful—reducing chaos
                  for end users and making teams proud of what they ship.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="card p-7 text-left">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl border border-slate-800/70 bg-slate-950/40">
            <HeartHandshake size={18} className="text-emerald-200" />
          </div>
          <div>
            <div className="text-lg font-semibold text-slate-50">
              Problems we help solve
            </div>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">
              From MVPs to rewrites, we help teams move from “it works on my machine” to
              production-ready systems with clean UX, secure APIs, and predictable delivery.
            </p>
            <ul className="mt-5 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
              {[
                'Slow product velocity and messy codebases',
                'Unclear UX and low conversion funnels',
                'Performance issues and rising cloud costs',
                'Insecure auth, permissions, and data exposure',
                'API reliability and observability gaps',
                'Design inconsistency across screens',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-cyan-200">Team</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
              People behind the work
            </h2>
          </div>
          <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
            <Users size={16} />
            <span>Dummy profiles</span>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <Reveal key={m.name}>
              <div className="card p-6 text-left">
                <div className="text-base font-semibold text-slate-50">{m.name}</div>
                <div className="mt-1 text-xs font-medium text-slate-400">{m.role}</div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{m.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <div className="text-sm font-semibold text-violet-200">Core values</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
            The way we work
          </h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            {
              title: 'Clarity over chaos',
              body: 'Write things down, reduce ambiguity, and keep stakeholders aligned.',
            },
            {
              title: 'Craft with pragmatism',
              body: 'Build maintainable systems without over-engineering.',
            },
            {
              title: 'Ownership, not heroics',
              body: 'Predictable delivery beats last-minute miracles.',
            },
          ].map((v, i) => (
            <Reveal key={v.title} delay={i * 0.03}>
              <div className="card p-6 text-left">
                <div className="text-base font-semibold text-slate-50">{v.title}</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}

