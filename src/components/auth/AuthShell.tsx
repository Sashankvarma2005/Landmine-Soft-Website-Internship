import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'

export function AuthShell(props: {
  title: string
  subtitle: string
  children: React.ReactNode
  footer: React.ReactNode
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="lg:col-span-5"
      >
        <Link to="/" className="inline-flex items-center gap-2 ring-focus">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-slate-800/80 bg-slate-900/40">
            <Shield size={16} className="text-cyan-200" />
          </span>
          <span className="text-sm font-semibold text-slate-50">Landmine Soft</span>
        </Link>

        <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-slate-50">
          {props.title}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
          {props.subtitle}
        </p>

        <div className="mt-6 card p-6 text-left">
          <div className="text-sm font-semibold text-slate-50">Security note</div>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            These screens are UI-only for the assignment. If you want, we can wire a real
            auth backend later (JWT/session, OAuth, etc.).
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut', delay: 0.05 }}
        className="lg:col-span-7"
      >
        <div className="card p-7">
          {props.children}
          <div className="mt-6 border-t border-slate-800/70 pt-5 text-sm text-slate-300">
            {props.footer}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

