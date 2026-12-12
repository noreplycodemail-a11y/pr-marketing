import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import heroPrStudioImg from '../../assets/hero-pr-studio.jpg'
import { capabilities } from '../../data/homeData'
import { useScrollZoomExpand } from '../../hooks/useScrollZoomExpand'

const CapabilitiesSection = () => {
  const {
    desktopMotion,
    runwayRef,
    stickyFrameRef,
    anchorRef,
    imageClipRef,
    imageMediaRef,
    textLayerRef,
    captionLayerRef,
  } = useScrollZoomExpand()

  if (!desktopMotion) {
    return (
      <section className="relative overflow-x-clip bg-paper py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              The Practice
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.08] tracking-tight text-ink sm:text-4xl">
              Your Narrative, Media &amp;{' '}
              <em className="italic text-brand">Brand Growth Partner.</em>
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-ink/75">
              A focused team of 45+ strategists, publicists, and brand builders shaping
              category-defining campaigns across 18 industries—and counting.
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl bg-forest">
              <img
                src={heroPrStudioImg}
                alt="Creative marketing strategists reviewing editorial lookbooks and color swatches in a sunlit agency studio"
                loading="lazy"
                width="1280"
                height="720"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <Link
              to="/services"
              className="group mt-5 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <span>Explore All Services</span>
              <FiArrowUpRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-ink/12 border-y border-ink/12 md:col-span-7">
            {capabilities.map((item) => (
              <article key={item.index} className="py-6 sm:py-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4 sm:gap-6">
                    <span className="mt-1 font-serif text-xl text-brand/70">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl tracking-tight text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/70">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/services"
                    aria-label={`Explore ${item.title}`}
                    className="mt-1 shrink-0 p-2 text-ink/55 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <FiArrowUpRight aria-hidden="true" className="size-5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative overflow-x-clip bg-paper">
      <div ref={runwayRef} className="relative h-[220dvh]">
        <div
          ref={stickyFrameRef}
          className="sticky top-[var(--header-height,4.75rem)] h-[calc(100dvh-var(--header-height,4.75rem))] w-full overflow-hidden"
        >
          {/* Text + Layout Grid (fades cleanly as image expands to full viewport) */}
          <div
            ref={textLayerRef}
            className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-5 sm:px-8"
          >
            <div className="grid w-full items-center gap-10 md:grid-cols-12 lg:gap-14">
              {/* Left Column */}
              <div className="md:col-span-5">
                <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
                  The Practice
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-[1.08] tracking-tight text-ink lg:text-[2.45rem]">
                  Your Narrative, Media &amp;{' '}
                  <em className="italic text-brand">Brand Growth Partner.</em>
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/75">
                  A focused team of 45+ strategists, publicists, and brand builders
                  shaping category-defining campaigns across 18 industries—and counting.
                </p>

                {/* Anchor geometry box matching resting card size */}
                <div
                  ref={anchorRef}
                  aria-hidden="true"
                  className="mt-5 aspect-[16/9] w-full rounded-2xl"
                />

                <Link
                  to="/services"
                  className="group mt-5 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <span>Explore All Services</span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>

              {/* Right Column: Compact 01-04 Capabilities List */}
              <div className="divide-y divide-ink/12 border-y border-ink/12 md:col-span-7">
                {capabilities.map((item) => (
                  <article key={item.index} className="group py-4 lg:py-5">
                    <div className="flex items-start justify-between gap-5">
                      <div className="flex gap-5">
                        <span className="mt-0.5 font-serif text-xl text-brand/70 transition-colors group-hover:text-brand">
                          {item.index}
                        </span>
                        <div>
                          <h3 className="font-serif text-xl tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1 lg:text-2xl">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-ink/70 lg:text-sm">
                            {item.summary}
                          </p>
                        </div>
                      </div>

                      <Link
                        to="/services"
                        aria-label={`Explore ${item.title}`}
                        className="mt-0.5 shrink-0 p-1.5 text-ink/55 transition-colors group-hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      >
                        <FiArrowUpRight aria-hidden="true" className="size-4 lg:size-5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Scroll-Expanding Studio Image Layer (starts clipped to left anchorRef -> opens to full viewport) */}
          <div
            ref={imageClipRef}
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-forest will-change-[clip-path]"
          >
            <img
              ref={imageMediaRef}
              src={heroPrStudioImg}
              alt="Creative marketing strategists reviewing editorial lookbooks and color swatches in a sunlit agency studio"
              loading="lazy"
              width="1280"
              height="720"
              className="size-full object-cover will-change-transform"
            />

            {/* Full-screen editorial caption revealed once zoomed out */}
            <div
              ref={captionLayerRef}
              style={{ opacity: 0 }}
              className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-ink/20 to-transparent p-8 sm:p-12 lg:p-16"
            >
              <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.22em] text-mint uppercase">
                    Inside The Studio
                  </p>
                  <p className="mt-2 font-serif text-3xl text-paper sm:text-4xl lg:text-5xl">
                    Where narrative discipline meets{' '}
                    <em className="italic text-mint">cultural craft.</em>
                  </p>
                </div>
                <p className="text-xs font-medium tracking-[0.16em] text-paper/75 uppercase">
                  Mumbai · Bengaluru · London
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CapabilitiesSection
