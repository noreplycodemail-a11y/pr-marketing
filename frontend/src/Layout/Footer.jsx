import { FiArrowUpRight, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import codeCrafterLogo from '../assets/codecrafter-logo.png'

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const practiceAreas = [
  'Integrated PR & Media',
  'Brand Launch Strategy',
  'Digital & Creator PR',
  'Executive Positioning',
]

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-[48] overflow-hidden border-t border-mint/15 bg-ink text-paper shadow-[0_-24px_60px_-18px_rgba(23,40,38,0.4)]">
      {/* Subtle animated ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-drift-slow absolute -top-24 -right-24 size-96 rounded-full bg-brand/25 blur-3xl" />
        <div className="bg-drift-reverse absolute -bottom-28 -left-24 size-80 rounded-full bg-mint/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 lg:pt-20">
        <div className="grid gap-12 border-b border-paper/12 pb-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Summary */}
          <div className="space-y-5 lg:col-span-5">
            <Link
              to="/"
              className="inline-flex items-baseline gap-1 rounded-sm font-serif text-3xl tracking-tight text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
            >
              <span>Veridian</span>
              <span aria-hidden="true" className="text-mint">
                .
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-paper/70">
              An integrated public relations and brand marketing collective shaping cultural
              relevance, earned trust, and measurable category leadership.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="mailto:hello@veridianpr.com"
                aria-label="Email Veridian"
                className="grid size-10 place-items-center rounded-full border border-paper/15 text-paper/80 transition-colors hover:border-mint/60 hover:bg-mint/10 hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
              >
                <FiMail aria-hidden="true" className="size-4" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Veridian on LinkedIn"
                className="grid size-10 place-items-center rounded-full border border-paper/15 text-paper/80 transition-colors hover:border-mint/60 hover:bg-mint/10 hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
              >
                <FiLinkedin aria-hidden="true" className="size-4" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Veridian on Instagram"
                className="grid size-10 place-items-center rounded-full border border-paper/15 text-paper/80 transition-colors hover:border-mint/60 hover:bg-mint/10 hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
              >
                <FiInstagram aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-xs font-semibold tracking-[0.16em] text-mint uppercase">
                Explore
              </h2>
              <ul className="mt-4 space-y-2.5">
                {navigationLinks.map(({ label, to }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="inline-flex items-center gap-1 rounded-sm text-sm text-paper/75 transition-colors hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.16em] text-mint uppercase">
                Capabilities
              </h2>
              <ul className="mt-4 space-y-2.5">
                {practiceAreas.map((item) => (
                  <li key={item} className="text-sm text-paper/75">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.16em] text-mint uppercase">
                Studios
              </h2>
              <div className="mt-4 space-y-3 text-sm text-paper/75">
                <p>Mumbai · Bengaluru · London</p>
                <a
                  href="mailto:hello@veridianpr.com"
                  className="group inline-flex items-center gap-1 text-paper transition-colors hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                >
                  <span>hello@veridianpr.com</span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 pt-8 text-xs text-paper/60 md:grid-cols-3 md:items-center">
          <p className="md:justify-self-start">
            © {year} Veridian Communications. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 md:justify-self-center">
            <span className="text-[11px] font-medium tracking-[0.12em] text-paper/65 uppercase">
              Designed &amp; Developed by
            </span>
            <a
              href="https://www.codecrafter.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Designed and developed by CodeCrafter Web Solutions"
              className="group inline-flex items-center rounded-sm py-1 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
            >
              <img
                src={codeCrafterLogo}
                alt="CodeCrafter Web Solutions"
                loading="lazy"
                className="h-6 w-auto object-contain opacity-90 brightness-0 invert transition-[opacity,transform] duration-200 group-hover:scale-[1.03] group-hover:opacity-100 motion-reduce:transition-none sm:h-7"
              />
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
              window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
            }}
            className="w-fit cursor-pointer rounded-sm transition-colors hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint md:justify-self-end"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
