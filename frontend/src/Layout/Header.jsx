import { useEffect, useId, useRef, useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { Link, NavLink } from 'react-router-dom'

const leftLinks = [
  { index: '01', label: 'Home', to: '/' },
  { index: '02', label: 'Services', to: '/services' },
]

const rightLinks = [
  { index: '03', label: 'Our Work', to: '/work' },
  { index: '04', label: 'About', to: '/about' },
]

const allMobileLinks = [
  ...leftLinks,
  ...rightLinks,
  { index: '05', label: 'Contact', to: '/contact' },
]

const desktopLinkClasses = ({ isActive }) =>
  `relative rounded-sm py-0.5 text-[13px] font-medium tracking-[0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${
    isActive
      ? 'text-ink after:scale-x-100'
      : 'text-ink/70 hover:text-ink after:scale-x-0 hover:after:scale-x-100'
  } after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:bg-brand after:transition-transform after:duration-200 motion-reduce:after:transition-none`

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
    <header ref={headerRef} onKeyDown={handleKeyDown} className="sticky top-0 z-50">
      <a
        href="#main-content"
        className="visually-hidden fixed top-2.5 left-4 z-[60] rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        Skip to main content
      </a>

      {/* Slim Editorial Paper Header Bar */}
      <div
        className={`relative z-50 bg-paper/95 text-ink backdrop-blur-md transition-shadow duration-200 motion-reduce:transition-none ${
          scrolled ? 'shadow-[0_10px_30px_-20px_rgba(23,40,38,0.28)]' : ''
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 py-1.5 sm:px-8">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center border-y border-ink/20 py-2">
            {/* Center Brand Wordmark */}
            <Link
              to="/"
              onClick={closeMenu}
              className="col-start-2 row-start-1 justify-self-center rounded-sm text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <span className="block font-serif text-[1.65rem] leading-none tracking-tight text-ink sm:text-[1.95rem]">
                Veridian
                <span aria-hidden="true" className="text-brand">
                  .
                </span>
              </span>
              <span className="mt-1 block text-[8.5px] font-medium tracking-[0.24em] text-ink/70 uppercase sm:text-[9px]">
                PR &amp; Brand Studio
              </span>
            </Link>

            {/* Primary Navigation Split Around Center Brand */}
            <nav aria-label="Primary" className="hidden md:contents">
              <div className="col-start-1 row-start-1 flex items-center justify-end gap-9 pr-10 lg:gap-14 lg:pr-16">
                {leftLinks.map(({ label, to }) => (
                  <NavLink key={to} to={to} end={to === '/'} className={desktopLinkClasses}>
                    {label}
                  </NavLink>
                ))}
              </div>

              <div className="col-start-3 row-start-1 flex items-center justify-start gap-8 pl-10 lg:gap-12 lg:pl-16">
                {rightLinks.map(({ label, to }) => (
                  <NavLink key={to} to={to} className={desktopLinkClasses}>
                    {label}
                  </NavLink>
                ))}

                <span aria-hidden="true" className="h-4 w-px bg-ink/20" />

                <NavLink to="/contact" className={desktopLinkClasses}>
                  Contact
                </NavLink>
              </div>
            </nav>

            {/* Mobile Menu Trigger (right column on < md) */}
            <div className="col-start-3 row-start-1 flex justify-end md:hidden">
              <button
                ref={menuButtonRef}
                type="button"
                aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={menuOpen}
                aria-controls={menuId}
                onClick={() => setMenuOpen((open) => !open)}
                className="grid size-9 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                {menuOpen ? (
                  <FiX aria-hidden="true" className="size-4" />
                ) : (
                  <FiMenu aria-hidden="true" className="size-4" />
                )}
              </button>
            </div>
          </div>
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
          {allMobileLinks.map(({ index, label, to }) => (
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
              <span className="font-serif text-3xl tracking-tight">{label}</span>
              <span className="text-xs font-semibold tracking-[0.16em] text-brand">
                {index}
              </span>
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
