import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="card mx-auto max-w-2xl p-8 text-left">
      <div className="text-sm font-semibold text-cyan-200">404</div>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-50">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-6 text-slate-300">
        The page you’re looking for doesn’t exist (or it moved). Use the navigation or
        head back home.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary">
          Go home
        </Link>
        <Link to="/contact" className="btn-ghost">
          Contact
        </Link>
      </div>
    </div>
  )
}

