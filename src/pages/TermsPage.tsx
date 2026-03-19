export function TermsPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
          Terms & Conditions
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-300">
          Bonus UI-only page. This is placeholder content and not legal advice.
        </p>
      </section>

      <section className="card p-7 text-left space-y-5">
        <div>
          <div className="text-sm font-semibold text-slate-50">Use of the site</div>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            This website is provided for informational purposes. Content may change without notice.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-50">Intellectual property</div>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Branding, UI, and content are owned by Landmine Soft (dummy for this assignment) unless otherwise stated.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-50">Limitation of liability</div>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            We are not liable for damages arising from use of this site. Replace this section with real legal terms.
          </p>
        </div>
      </section>
    </div>
  )
}

