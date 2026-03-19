import { Link } from 'react-router-dom'

const posts = [
  {
    title: 'Designing for trust in B2B software',
    excerpt:
      'How typography, spacing, and interaction patterns signal reliability—without looking generic.',
    tag: 'UI/UX',
    date: 'Mar 2026',
  },
  {
    title: 'Performance isn’t a sprint—here’s a practical approach',
    excerpt:
      'A lightweight checklist for fast pages, lean bundles, and sane API latency targets.',
    tag: 'Engineering',
    date: 'Mar 2026',
  },
  {
    title: 'Security basics for MVP teams',
    excerpt:
      'Simple defaults you can adopt early to avoid painful rewrites later: auth, permissions, and data handling.',
    tag: 'Security',
    date: 'Mar 2026',
  },
] as const

export function BlogPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
          Blog
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-300">
          Bonus UI-only page. Posts are dummy content to showcase layout and typography.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {posts.map((p) => (
          <article key={p.title} className="card p-6 text-left">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full border border-slate-800/80 bg-slate-900/40 px-3 py-1 text-xs font-semibold text-slate-200">
                {p.tag}
              </span>
              <span className="text-xs text-slate-500">{p.date}</span>
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-50">{p.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">{p.excerpt}</p>
            <div className="mt-5">
              <Link className="text-sm font-semibold text-cyan-200 hover:text-cyan-100 ring-focus" to="#">
                Read more (UI)
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}

