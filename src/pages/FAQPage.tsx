const faqs = [
  {
    q: 'Do you work with startups or enterprise clients?',
    a: 'Both. Our process is lightweight enough for early-stage teams and structured enough for enterprise delivery.',
  },
  {
    q: 'Can you take over an existing codebase?',
    a: 'Yes. We start with a short audit, map risk areas, and propose an incremental plan so you keep shipping.',
  },
  {
    q: 'Do you provide maintenance after launch?',
    a: 'We can. Many clients keep us on a small monthly retainer for iteration, monitoring, and support.',
  },
  {
    q: 'What is your typical timeline?',
    a: 'Small MVPs can ship in 2–6 weeks. Larger products vary—scope and constraints matter more than averages.',
  },
] as const

export function FAQPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
          FAQ
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-300">
          Dummy content page (bonus). Replace with real questions as the company site evolves.
        </p>
      </section>

      <section className="grid gap-3">
        {faqs.map((f) => (
          <details key={f.q} className="card p-6 group">
            <summary className="cursor-pointer list-none text-left text-base font-semibold text-slate-50 ring-focus">
              <span className="select-none">{f.q}</span>
            </summary>
            <p className="mt-3 text-left text-sm leading-6 text-slate-300">{f.a}</p>
          </details>
        ))}
      </section>
    </div>
  )
}

