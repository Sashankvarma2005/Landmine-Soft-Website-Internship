import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-slate-900/70 bg-slate-950/30">
      <div className="container-x py-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="text-base font-semibold text-slate-50">Landmine Soft</div>
            <p className="mt-2 max-w-md text-sm text-slate-300">
              We’re a product-minded software studio helping teams ship secure,
              scalable web and mobile experiences—fast, with quality you can measure.
            </p>
            <div className="mt-4 grid gap-2 text-sm text-slate-300">
              <div className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 text-slate-400" />
                <span>hello@landminesoft.example</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 text-slate-400" />
                <span>+91 90000 00000</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 text-slate-400" />
                <span>Hyderabad, India (dummy address)</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-8 sm:grid-cols-3">
              <div>
                <div className="text-sm font-semibold text-slate-50">Company</div>
                <ul className="mt-3 grid gap-2 text-sm text-slate-300">
                  <li>
                    <Link className="ring-focus hover:text-slate-50" to="/about">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link className="ring-focus hover:text-slate-50" to="/careers">
                      Careers
                    </Link>
                  </li>
                  <li>
                    <Link className="ring-focus hover:text-slate-50" to="/blog">
                      Blog
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-50">Services</div>
                <ul className="mt-3 grid gap-2 text-sm text-slate-300">
                  <li>
                    <Link className="ring-focus hover:text-slate-50" to="/services">
                      Web Development
                    </Link>
                  </li>
                  <li>
                    <Link className="ring-focus hover:text-slate-50" to="/services">
                      Mobile Apps
                    </Link>
                  </li>
                  <li>
                    <Link className="ring-focus hover:text-slate-50" to="/services">
                      UI/UX Design
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-50">Legal</div>
                <ul className="mt-3 grid gap-2 text-sm text-slate-300">
                  <li>
                    <Link className="ring-focus hover:text-slate-50" to="/privacy">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link className="ring-focus hover:text-slate-50" to="/terms">
                      Terms
                    </Link>
                  </li>
                  <li>
                    <Link className="ring-focus hover:text-slate-50" to="/faq">
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/70 pt-6">
              <div className="text-xs text-slate-500">
                © {new Date().getFullYear()} Landmine Soft. All rights reserved.
              </div>
              <div className="flex items-center gap-2">
                <a
                  className="btn-ghost px-3"
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                </a>
                <a
                  className="btn-ghost px-3"
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

