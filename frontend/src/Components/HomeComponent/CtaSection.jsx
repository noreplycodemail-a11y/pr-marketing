import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const CtaSection = () => {
  return (
    <section className="relative overflow-hidden bg-brand py-20 text-paper lg:py-24">
      <div className="reveal-scale-up relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="font-serif text-4xl leading-[1.06] tracking-tight text-paper sm:text-5xl lg:text-6xl">
          Ready to earn attention that{' '}
          <em className="italic text-mint">compounds?</em>
        </h2>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2.5 rounded-full bg-paper px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-mint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          >
            <span>Book a Discovery Call</span>
            <FiArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </Link>

          <a
            href="mailto:hello@veridianpr.com"
            className="border-b border-paper/35 pb-1 text-sm font-medium text-paper transition-colors hover:border-[#FFE0BA] hover:text-[#FFE0BA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          >
            hello@veridianpr.com
          </a>
        </div>
      </div>
    </section>
  )
}

export default CtaSection
