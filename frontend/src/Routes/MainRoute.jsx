import { Link, Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'

const MainRoute = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* <Route path="/about" element={<h1>About Us</h1>} />
      <Route path="/services" element={<h1>Our Services</h1>} />
      <Route path="/work" element={<h1>Our Work</h1>} />
      <Route path="/contact" element={<h1>Contact Us</h1>} /> */}

      <Route
        path="*"
        element={
          <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              404 — Page Not Found
            </p>
            <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              This page is still <em className="italic text-brand">in the studio</em>.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">
              We are currently crafting this section. Head back to the Veridian home page to
              explore our integrated PR and marketing work.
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
