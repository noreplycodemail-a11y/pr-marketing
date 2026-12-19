import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import About from '../Pages/About'
import Contact from '../Pages/Contact'
import Home from '../Pages/Home'
import ServiceDetail from '../Pages/ServiceDetail'
import Services from '../Pages/Services'
import Work from '../Pages/Work'

const MainRoute = () => {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  useScrollReveal(location.pathname)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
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
      </motion.div>
    </AnimatePresence>
  )
}

export default MainRoute
