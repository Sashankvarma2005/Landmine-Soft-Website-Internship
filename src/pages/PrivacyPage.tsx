export function PrivacyPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-300">
          Bonus UI-only page. This is placeholder content and not legal advice.
        </p>
      </section>

      <section className="card p-7 text-left space-y-5">
        <div>
          <div className="text-sm font-semibold text-slate-50">What we collect</div>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Basic contact information you provide via forms (name, email, message) and
            non-sensitive analytics data (page views, device type).
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-50">How we use it</div>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            To respond to inquiries, improve the website experience, and maintain security.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-50">Your choices</div>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            You can request deletion or correction of your data by contacting us at the email
            listed on the Contact page.
          </p>
        </div>
      </section>
    </div>
  )
}

