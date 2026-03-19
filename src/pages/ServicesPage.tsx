import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { services } from '../data/siteData'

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

export function ServicesPage() {
  return (
    <div className="space-y-12 sm:space-y-14">
      <section className="space-y-4">
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
          Services
        </h1>
        <p className="max-w-3xl text-pretty text-base leading-7 text-slate-300">
          Choose a single service or a full delivery squad. We keep scope crisp,
          communicate often, and ship work you can maintain.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {services.map(({ title, description, Icon }, i) => (
          <Reveal key={title} delay={i * 0.03}>
            <div className="card p-7 text-left">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-slate-800/70 bg-slate-950/40">
                  <Icon size={18} className="text-cyan-200" />
                </div>
                <div>
                  <div className="text-lg font-semibold text-slate-50">{title}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                {[
                  'Discovery & planning',
                  'Design and prototyping',
                  'Implementation',
                  'QA & handoff',
                ].map((b) => (
                  <div key={b} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <Link to="/contact" className="btn-ghost">
                  Discuss this service <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  )
}

