import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import About from '../Pages/About'
import Contact from '../Pages/Contact'
import Home from '../Pages/Home'
import Services from '../Pages/Services'
import Work from '../Pages/Work'

const MainRoute = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  useScrollReveal(pathname)

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/work" element={<Work />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      <Route
        path="*"
        element={
          <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              404 — Page Not Found
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              This page is still <em className="italic text-brand">in the studio</em>.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">
              We are currently crafting this section. Head back to the CCWS Academy home page to
              explore our integrated PR and brand marketing work.
            </p>
            <Link
              to="/"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              Back to Home
            </Link>
          </section>
        }
      />
    </Routes>
  )
}

export default MainRoute
