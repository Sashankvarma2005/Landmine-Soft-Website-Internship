import { useMemo, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '../../lib/cn'

type NavItem = { label: string; to: string }

const primary: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  const secondary = useMemo<NavItem[]>(
    () => [
      { label: 'FAQ', to: '/faq' },
      { label: 'Blog', to: '/blog' },
      { label: 'Login', to: '/login' },
    ],
    [],
  )

  return (
    <header className="sticky top-0 z-50 border-b border-slate-900/70 bg-slate-950/55 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link to="/" className="group inline-flex items-center gap-2 ring-focus">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-slate-800/80 bg-slate-900/40">
            <span className="h-3 w-3 rounded-sm bg-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.55)]" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight text-slate-50">
              Landmine Soft
            </div>
            <div className="text-[11px] text-slate-400">Build. Ship. Scale.</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {primary.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-3 py-2 text-sm font-medium text-slate-300 transition ring-focus hover:bg-slate-900/60 hover:text-slate-100',
                  isActive && 'bg-slate-900/60 text-slate-50',
                )
              }
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <NavLink to="/login" className="btn-ghost">
            Login
          </NavLink>
          <NavLink to="/register" className="btn-primary">
            Register
          </NavLink>
        </div>

        <button
          type="button"
          className="md:hidden btn-ghost px-3"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-t border-slate-900/70 bg-slate-950/70 backdrop-blur"
          >
            <div className="container-x py-4">
              <div className="grid gap-1">
                {[...primary, ...secondary].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium ring-focus transition',
                      pathname === item.to
                        ? 'bg-slate-900/60 text-slate-50'
                        : 'text-slate-300 hover:bg-slate-900/60 hover:text-slate-100',
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-slate-500">{item.to}</span>
                  </Link>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost">
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="btn-primary"
                >
                  Register
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

