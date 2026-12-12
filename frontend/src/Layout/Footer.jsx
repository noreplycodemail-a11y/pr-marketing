import { FiArrowUp, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import ccwsLogo from '../assets/ccws-academy-logo.png'
import codeCrafterLogo from '../assets/codecrafter-logo.png'

const leftNavLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/work' },
  { label: 'Home', to: '/' },
  { label: 'Contact Us', to: '/contact' },
]

const rightNavLinks = [
  { label: 'Studios', to: '/about' },
  { label: 'Careers', to: '/about' },
  { label: 'Case Studies', to: '/work' },
  { label: 'Privacy Policy', to: '/contact' },
]

const socialLinks = [
  {
    label: 'CCWS Academy on Instagram',
    href: 'https://www.instagram.com',
    icon: <FiInstagram aria-hidden="true" className="size-4.5" />,
  },
  {
    label: 'CCWS Academy on X',
    href: 'https://x.com',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4.5">
        <path
          d="M5 4L19 20M19 4L5 20"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: 'CCWS Academy on LinkedIn',
    href: 'https://www.linkedin.com',
    icon: <FiLinkedin aria-hidden="true" className="size-4.5" />,
  },
  {
    label: 'Email CCWS Academy',
    href: 'mailto:hello@ccwsacademy.com',
    icon: <FiMail aria-hidden="true" className="size-4.5" />,
  },
]

const Footer = () => {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <footer className="relative z-[48] overflow-hidden shadow-[0_-24px_60px_-18px_rgba(11,25,54,0.32)]">
      {/* 1. Playful Illustrated Sketch Divider Strip */}
      <div aria-hidden="true" className="relative bg-white pt-12 sm:pt-16">
        <div className="relative mx-auto flex h-24 max-w-7xl items-end justify-between px-5 sm:h-28 sm:px-8">
          {/* Left: Tilted Creative Sketch Pencil resting on baseline */}
          <div className="relative flex items-end gap-2">
            <span className="-mb-1.5 inline-block size-3.5 rounded-full border-[2.5px] border-ink bg-white" />
            <svg viewBox="0 0 180 110" fill="none" className="h-24 w-40 sm:h-28 sm:w-48">
              <g transform="rotate(-32 24 98)">
                <polygon
                  points="10,98 40,83 40,113"
                  fill="#F7F9FC"
                  stroke="#0B1936"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <polygon points="10,98 21,92.5 21,103.5" fill="#0B1936" />
                <rect
                  x="40"
                  y="83"
                  width="125"
                  height="30"
                  fill="#FFFFFF"
                  stroke="#0B1936"
                  strokeWidth="3.5"
                />
                <line x1="40" y1="93" x2="165" y2="93" stroke="#FFA646" strokeWidth="4" />
                <line x1="40" y1="103" x2="165" y2="103" stroke="#1D4ED8" strokeWidth="3" />
              </g>
            </svg>
          </div>

          {/* Right: Playful Studio Champion Holding Trophy */}
          <svg
            viewBox="0 0 170 150"
            fill="none"
            className="doodle-float-b -mb-1 h-28 w-32 shrink-0 sm:h-34 sm:w-40"
          >
            {/* Trophy */}
            <path
              d="M28 54H60L54 80C52 86 48 90 44 90C40 90 36 86 34 80L28 54Z"
              fill="#FFA646"
              stroke="#0B1936"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M28 60C20 60 18 72 28 74M60 60C68 60 70 72 60 74"
              stroke="#0B1936"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path d="M44 90V101M35 101H53" stroke="#0B1936" strokeWidth="3" strokeLinecap="round" />
            <circle cx="44" cy="68" r="4" fill="#1D4ED8" />

            {/* Wavy Mascot Hair & Cool Glasses Character */}
            <path
              d="M78 44C74 30 88 22 97 29C105 18 122 20 126 32C138 28 148 40 142 52C150 62 142 78 130 78C125 88 100 88 94 78C80 78 72 60 78 44Z"
              fill="#0B1936"
            />
            <circle cx="112" cy="56" r="19" fill="#F7F9FC" stroke="#0B1936" strokeWidth="3" />
            {/* Cool Cobalt/Orange Shades */}
            <rect x="97" y="49" width="13" height="9" rx="2.5" fill="#1D4ED8" stroke="#0B1936" strokeWidth="2.2" />
            <rect x="114" y="49" width="13" height="9" rx="2.5" fill="#FFA646" stroke="#0B1936" strokeWidth="2.2" />
            <line x1="110" y1="53" x2="114" y2="53" stroke="#0B1936" strokeWidth="2.2" />
            <path d="M105 65C109 69 116 69 120 65" stroke="#0B1936" strokeWidth="2.5" strokeLinecap="round" />

            {/* Body & Arms */}
            <path
              d="M95 84H128L133 122H90L95 84Z"
              fill="#1D4ED8"
              stroke="#0B1936"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M95 92L60 80" stroke="#0B1936" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M98 122V146M122 122V146" stroke="#0B1936" strokeWidth="3.5" strokeLinecap="round" />
            {/* Tiny celebration bubbles */}
            <circle cx="152" cy="24" r="4" stroke="#0B1936" strokeWidth="2.5" />
            <circle cx="161" cy="14" r="2.5" fill="#FFA646" />
          </svg>
        </div>
        <div className="h-[2.5px] w-full bg-ink" />
      </div>

      {/* 2. Vibrant Funky Orange Footer Stage */}
      <div className="relative bg-mint text-ink">
        {/* Soft ambient royal-blue glint inside orange footer */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-drift-slow absolute -top-24 right-[12%] size-80 rounded-full bg-white/25 blur-3xl" />
          <div className="bg-drift-reverse absolute -bottom-24 left-[8%] size-72 rounded-full bg-brand/12 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pt-14 pb-12 sm:px-8 lg:pt-16">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left: Retro Phone Card + Witty End-of-Page Message */}
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:col-span-5">
              <Link
                to="/contact"
                aria-label="Say Hi to CCWS Academy — Contact us"
                className="group relative shrink-0 overflow-hidden rounded-2xl border-4 border-ink bg-ink p-2.5 shadow-[6px_6px_0_#1D4ED8] transition-transform duration-300 hover:-translate-y-1 hover:rotate-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none"
              >
                <div className="relative flex h-44 w-32 flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-b from-forest to-ink p-2.5">
                  {/* "Say Hi!" Comic Speech Bubble */}
                  <span className="self-end rounded-full bg-brand px-3 py-1 text-[11px] font-bold tracking-tight text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                    Say Hi!
                  </span>

                  {/* Stylized Creative Host Silhouette */}
                  <svg viewBox="0 0 110 115" fill="none" className="mx-auto -mb-2.5 h-32 w-28">
                    <circle cx="55" cy="40" r="20" fill="#F2D8C2" stroke="#0B1936" strokeWidth="3" />
                    <path
                      d="M35 38C35 23 44 17 55 17C66 17 75 23 75 38C70 30 62 28 55 28C48 28 40 30 35 38Z"
                      fill="#0B1936"
                    />
                    <rect x="42" y="36" width="11" height="7" rx="2" fill="#0B1936" />
                    <rect x="57" y="36" width="11" height="7" rx="2" fill="#0B1936" />
                    <path d="M48 50C52 54 58 54 62 50" stroke="#0B1936" strokeWidth="2.5" strokeLinecap="round" />
                    <path
                      d="M22 115C24 85 37 72 55 72C73 72 86 85 88 115"
                      fill="#FFA646"
                      stroke="#0B1936"
                      strokeWidth="3"
                    />
                    <path
                      d="M44 73L55 88L66 73"
                      fill="#1D4ED8"
                      stroke="#0B1936"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    {/* Waving Hand */}
                    <circle
                      cx="88"
                      cy="74"
                      r="8"
                      fill="#F2D8C2"
                      stroke="#0B1936"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
              </Link>

              <div className="max-w-xs space-y-3">
                <p className="font-display text-lg leading-[1.35] font-medium text-ink sm:text-xl">
                  Congratulations for traveling from start to the end of this page!
                </p>
                <p className="text-sm font-medium leading-relaxed text-ink/85">
                  We’ll add <strong className="font-bold text-ink">10,000 steps</strong> to your
                  creative tracker! Ready to build something bold?
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 border-b-2 border-ink pb-0.5 text-xs font-bold tracking-[0.12em] text-ink uppercase transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  Start a Brief →
                </Link>
              </div>
            </div>

            {/* Middle: Crisp Two-Column Navigation Links */}
            <div className="grid grid-cols-2 gap-8 lg:col-span-5 lg:justify-items-center">
              <ul className="space-y-3">
                {leftNavLinks.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="inline-block rounded-sm font-display text-base font-bold tracking-tight text-ink transition-transform duration-200 hover:translate-x-1 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>

              <ul className="space-y-3">
                {rightNavLinks.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="inline-block rounded-sm font-display text-base font-bold tracking-tight text-ink transition-transform duration-200 hover:translate-x-1 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Vertical Outlined Social Icons Stack */}
            <div className="flex flex-row gap-3 lg:col-span-2 lg:flex-col lg:items-end">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={social.label}
                  className="grid size-10 place-items-center rounded-xl border-2 border-ink/80 bg-white/25 text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Agency Bio Summary Paragraph */}
          <div className="mt-12 flex flex-col gap-5 border-t border-ink/15 pt-7 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-4xl text-xs leading-relaxed font-medium text-ink/85 sm:text-[13px]">
              CCWS Academy is an integrated brand marketing, creative, and strategic communications
              studio across Mumbai, Bengaluru, and London. With a collective of strategists,
              designers, and media storytellers, we craft campaigns built for lasting cultural
              relevance and measurable commercial growth.
            </p>

            <Link
              to="/"
              className="inline-flex w-fit shrink-0 items-center rounded-xl bg-white px-3.5 py-2 shadow-sm transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none"
            >
              <img
                src={ccwsLogo}
                alt="CCWS Academy"
                loading="lazy"
                className="h-8 w-auto object-contain"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* 3. Deep Navy Attribution Strip with Crisp White CodeCrafter Logo + Back-to-Top */}
      <div className="border-t border-paper/10 bg-ink px-5 py-5 text-paper sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 text-xs text-paper/65 md:grid-cols-3 md:items-center">
          <p className="md:justify-self-start">
            © {year} CCWS Academy. All rights reserved.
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
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-paper/20 px-4 py-1.5 text-xs font-semibold text-paper transition-colors hover:border-mint hover:bg-mint hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint md:justify-self-end"
          >
            <span>Top</span>
            <FiArrowUp aria-hidden="true" className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
