import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Footer } from './footer/Footer'
import { Navbar } from './nav/Navbar'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

export function SiteLayout() {
  return (
    <div className="relative min-h-dvh">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(148 163 184 / 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgb(148 163 184 / 0.35) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(60% 40% at 50% 20%, black 20%, transparent 70%)',
          WebkitMaskImage:
            'radial-gradient(60% 40% at 50% 20%, black 20%, transparent 70%)',
        }}
      />

      <ScrollToTop />
      <Navbar />
      <main className="container-x relative py-10 sm:py-14">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

