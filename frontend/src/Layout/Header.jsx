import { motion } from 'framer-motion'
import { useEffect, useId, useRef, useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { Link, NavLink } from 'react-router-dom'
import ccwsLogo from '../assets/ccws-academy-logo.png'

const navLinks = [
  { index: '01', label: 'Home', to: '/' },
  { index: '04', label: 'About', to: '/about' },
  { index: '02', label: 'Services', to: '/services' },
  { index: '03', label: 'Our Work', to: '/work' },
 
  { index: '05', label: 'Contact Us', to: '/contact' },
]

/**
 * Playful page-specific vector emblem styled to match Veridian's editorial doodles.
 */
const NavActiveEmblem = ({ to, className = '' }) => {
  switch (to) {
    case '/':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
          <path
            d="M4.5 13.5L14 5L23.5 13.5V22.5C23.5 23.33 22.83 24 22 24H6C5.17 24 4.5 23.33 4.5 22.5V13.5Z"
            fill="#FFA646"
            stroke="#0B1936"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M11 24V16.5H17V24"
            fill="#F7F9FC"
            stroke="#0B1936"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="22.5" cy="6.5" r="2" fill="#1D4ED8" />
        </svg>
      )

    case '/services':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
          <path
            d="M14 3.5L16.7 11.3L24.5 14L16.7 16.7L14 24.5L11.3 16.7L3.5 14L11.3 11.3L14 3.5Z"
            fill="#FFA646"
            stroke="#0B1936"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="22.5" cy="6" r="2.2" fill="#1D4ED8" />
        </svg>
      )

    case '/work':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
          <rect
            x="4"
            y="10"
            width="20"
            height="14"
            rx="2.5"
            fill="#F7F9FC"
            stroke="#0B1936"
            strokeWidth="2"
          />
          <path
            d="M4 10L6.5 4.5L23.5 7.5L21 12.5"
            fill="#FFA646"
            stroke="#0B1936"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M11.5 14.5L17.5 17.5L11.5 20.5V14.5Z" fill="#1D4ED8" />
        </svg>
      )

    case '/about':
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
          <path
            d="M14 4.5C9.86 4.5 6.5 7.86 6.5 12C6.5 14.62 7.84 16.93 9.88 18.28C10.35 18.59 10.65 19.1 10.65 19.66V21H17.35V19.66C17.35 19.1 17.65 18.59 18.12 18.28C20.16 16.93 21.5 14.62 21.5 12C21.5 7.86 18.14 4.5 14 4.5Z"
            fill="#FFA646"
            stroke="#0B1936"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M11.2 24H16.8"
            stroke="#1D4ED8"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="14" cy="11.5" r="2" fill="#0B1936" />
        </svg>
      )

    case '/contact':
    default:
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
          <path
            d="M24 5L4 13.2L11.8 16.2L15 23.8L24 5Z"
            fill="#FFA646"
            stroke="#0B1936"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M24 5L11.8 16.2"
            stroke="#1D4ED8"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )
  }
}

const desktopLinkClasses = ({ isActive }) =>
  `group/nav relative inline-flex items-center whitespace-nowrap rounded-sm px-2.5 pt-3 pb-1.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand lg:px-3 lg:text-[13px] ${
    isActive
      ? 'font-semibold text-brand'
      : 'text-ink/80 hover:text-brand'
  }`

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuId = useId()
  const menuButtonRef = useRef(null)
  const headerRef = useRef(null)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const syncHeaderMetrics = () => {
      const headerEl = headerRef.current
      if (headerEl) {
        const headerHeight = headerEl.getBoundingClientRect().height
        document.documentElement.style.setProperty('--header-height', `${headerHeight}px`)
      }
      setScrolled(window.scrollY > 12)
    }

    syncHeaderMetrics()
    window.addEventListener('scroll', syncHeaderMetrics, { passive: true })
    window.addEventListener('resize', syncHeaderMetrics, { passive: true })
    return () => {
      window.removeEventListener('scroll', syncHeaderMetrics)
      window.removeEventListener('resize', syncHeaderMetrics)
    }
  }, [])

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && menuOpen) {
      closeMenu()
      menuButtonRef.current?.focus()
    }
  }

  return (
    /* Keep <header> free of backdrop-filter/transform so fixed mobile drawer fills 100dvh */
    <header ref={headerRef} onKeyDown={handleKeyDown} className="sticky top-0 z-50 w-full">
      <a
        href="#main-content"
        className="visually-hidden fixed top-2.5 left-4 z-[60] rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        Skip to main content
      </a>

      {/* Clean White Top Bar: CCWS Academy Brand Left, Spacious Uppercase Nav Right */}
      <div
        className={`relative z-50 border-b border-ink/8 bg-white/95 text-ink backdrop-blur-md transition-shadow duration-200 motion-reduce:transition-none ${
          scrolled ? 'shadow-[0_10px_28px_-18px_rgba(11,25,54,0.2)]' : ''
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-20">
          {/* Left: CCWS Academy Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <img
              src={ccwsLogo}
              alt="CCWS Academy"
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-11 motion-reduce:transition-none"
            />
          </Link>

          {/* Right: Spacious Uppercase Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-4 md:flex lg:gap-7">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={desktopLinkClasses}
              >
                {({ isActive }) => (
                  <>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 transition-[opacity,transform] duration-250 ease-out motion-reduce:transition-none ${
                        isActive
                          ? 'translate-y-0 scale-100 opacity-100'
                          : 'translate-y-2 scale-75 opacity-0 group-hover/nav:translate-y-0 group-hover/nav:scale-100 group-hover/nav:opacity-100 group-focus-visible/nav:translate-y-0 group-focus-visible/nav:scale-100 group-focus-visible/nav:opacity-100'
                      }`}
                    >
                      <NavActiveEmblem
                        to={to}
                        className="nav-emblem-active size-5 drop-shadow-[0_2px_4px_rgba(11,25,54,0.16)]"
                      />
                    </span>
                    <span>{label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="header-active-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                        className="absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-brand lg:inset-x-3"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-10 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:hidden"
          >
            {menuOpen ? (
              <FiX aria-hidden="true" className="size-4" />
            ) : (
              <FiMenu aria-hidden="true" className="size-4" />
            )}
          </button>
        </div>
      </div>

      {/* Full-Viewport Mobile Editorial Drawer */}
      <div
        id={menuId}
        inert={!menuOpen}
        className={`fixed inset-0 z-40 flex h-dvh flex-col justify-between overflow-y-auto bg-paper px-6 pt-24 pb-10 text-ink transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none md:hidden ${
          menuOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-3 opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="divide-y divide-ink/12 border-y border-ink/12">
          {navLinks.map(({ index, label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex items-center justify-between py-4.5 pl-1 transition-colors focus-visible:outline-2 focus-visible:outline-brand ${
                  isActive ? 'text-brand' : 'text-ink hover:text-brand'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="inline-flex items-center gap-3 font-serif text-3xl tracking-tight">
                    {isActive && (
                      <NavActiveEmblem to={to} className="nav-emblem-active size-6 shrink-0" />
                    )}
                    <span>{label}</span>
                  </span>
                  <span className="text-xs font-semibold tracking-[0.16em] text-brand">
                    {index}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="space-y-4 pt-8">
          <Link
            to="/contact"
            onClick={closeMenu}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 text-xs font-semibold tracking-[0.16em] text-paper uppercase transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <span>Start a Conversation</span>
            <FiArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <p className="text-center text-xs text-ink/55">
            Mumbai · Bengaluru · London · hello@veridianpr.com
          </p>
        </div>
      </div>
    </header>
  )
}

export default Header
