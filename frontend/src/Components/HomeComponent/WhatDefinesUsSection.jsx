import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import CultureWatcherMonkey from './CultureWatcherMonkey'

const WhatDefinesUsSection = () => {
  return (
    <section className="relative overflow-hidden border-y border-ink/8 bg-white pt-12 pb-16 text-ink lg:pt-16 lg:pb-22">
      {/* Subtle 1px geometric loop & circle line-art background (scroll-animated) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-85"
      >
        <svg
          viewBox="0 0 1440 260"
          fill="none"
          preserveAspectRatio="none"
          className="scroll-shift-right h-56 w-[112%] shrink-0 text-ink/12 sm:h-64"
        >
          <line x1="0" y1="130" x2="1440" y2="130" stroke="currentColor" strokeWidth="1" />
          <line x1="0" y1="18" x2="1440" y2="18" stroke="currentColor" strokeWidth="1" />
          <line x1="0" y1="242" x2="1440" y2="242" stroke="currentColor" strokeWidth="1" />
          <circle cx="150" cy="130" r="112" stroke="currentColor" strokeWidth="1" />
          <circle cx="410" cy="130" r="112" stroke="currentColor" strokeWidth="1" />
          <circle cx="710" cy="130" r="112" stroke="currentColor" strokeWidth="1" />
          <circle cx="1010" cy="130" r="112" stroke="currentColor" strokeWidth="1" />
          <circle cx="1290" cy="130" r="112" stroke="currentColor" strokeWidth="1" />
          <path
            d="M0 18C120 18 180 242 300 242C420 242 480 18 600 18C720 18 780 242 900 242C1020 242 1080 18 1200 18C1320 18 1380 242 1440 242"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M0 242C120 242 180 18 300 18C420 18 480 242 600 242C720 242 780 18 900 18C1020 18 1080 242 1200 242C1320 242 1380 18 1440 18"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Bold Heading + Interactive Cursor-Tracking Studio Monkey */}
        <div className="reveal-from-left lg:col-span-5">
          <h2 className="font-sans text-4xl font-bold tracking-[-0.025em] text-ink sm:text-5xl">
            What defines us
          </h2>

          <CultureWatcherMonkey />
        </div>

        {/* Right: Strong Manifesto + Concise Paragraph + Dark Pill CTA */}
        <div className="reveal-from-right lg:col-span-7">
          <p className="font-sans text-xl leading-[1.35] font-semibold tracking-[-0.015em] text-ink sm:text-2xl lg:text-[1.7rem]">
            We’re narrative architects at heart, strategists by discipline,
            culture-watchers in practice, and integrated at our core.
          </p>

          <p className="mt-6 max-w-2xl text-sm leading-[1.7] text-ink/68 sm:text-base">
            We’re on a mission to bring razor-sharp storytelling and earned
            credibility to ambitious brands worldwide. Driven by curiosity and
            measurable commercial impact, our in-house publicists, creative
            directors, and digital leads push the boundaries of communications
            to put your brand on the global stage.
          </p>

          <div className="mt-9">
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-sm font-semibold text-paper transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <span>Dive Into Our Culture</span>
              <FiArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhatDefinesUsSection
