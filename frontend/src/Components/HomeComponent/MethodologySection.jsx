import methodologyPrImg from '../../assets/methodology-pr-marketing.jpg'
import { methodologyPillars } from '../../data/homeData'
import { useScrollZoomExpand } from '../../hooks/useScrollZoomExpand'

const MethodPillarsList = ({ compact = false }) => (
  <ol
    className={`divide-y divide-paper/14 border-y border-paper/14 ${
      compact ? 'mt-7' : 'mt-9'
    }`}
  >
    {methodologyPillars.map((pillar) => (
      <li
        key={pillar.step}
        className={`group flex gap-5 transition-colors hover:bg-white/[0.02] ${
          compact ? 'py-4' : 'py-5'
        }`}
      >
        <span className="font-serif text-2xl text-mint">{pillar.step}</span>
        <div>
          <h3 className="text-base font-semibold text-paper transition-colors group-hover:text-mint">
            {pillar.title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-paper/68">
            {pillar.description}
          </p>
        </div>
      </li>
    ))}
  </ol>
)

const MethodologySection = () => {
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
      <section className="relative overflow-x-clip bg-ink py-20 text-paper lg:py-28">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-forest">
              <img
                src={methodologyPrImg}
                alt="Veridian brand and PR strategists reviewing campaign storyboards, press lookbooks, and media analytics in the studio"
                loading="lazy"
                width="1280"
                height="720"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs tracking-[0.14em] text-paper/55 uppercase">
              Mumbai · Bengaluru · London
            </p>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-mint uppercase">
              The Method
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-tight text-paper sm:text-5xl">
              Clarity before volume.{' '}
              <em className="italic text-mint">Culture before noise.</em>
            </h2>

            <MethodPillarsList />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative overflow-x-clip bg-ink text-paper">
      <div ref={runwayRef} className="relative h-[220dvh]">
        <div
          ref={stickyFrameRef}
          className="sticky top-[var(--header-height,4.75rem)] h-[calc(100dvh-var(--header-height,4.75rem))] w-full overflow-hidden"
        >
          {/* Foreground Two-Column Grid (fades cleanly as PR & Marketing visual expands) */}
          <div
            ref={textLayerRef}
            className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-5 sm:px-8"
          >
            <div className="grid w-full items-center gap-10 md:grid-cols-12 lg:gap-16">
              {/* Left Column: Anchor Box for Resting Image + Studio Cities */}
              <div className="md:col-span-6">
                <div
                  ref={anchorRef}
                  aria-hidden="true"
                  className="aspect-[16/10] w-full rounded-2xl"
                />
                <p className="mt-3 text-xs tracking-[0.14em] text-paper/55 uppercase">
                  Mumbai · Bengaluru · London
                </p>
              </div>

              {/* Right Column: The Method Headline & Pillars */}
              <div className="md:col-span-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-mint uppercase">
                  The Method
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-[1.08] tracking-tight text-paper lg:text-5xl">
                  Clarity before volume.{' '}
                  <em className="italic text-mint">Culture before noise.</em>
                </h2>

                <MethodPillarsList compact />
              </div>
            </div>
          </div>

          {/* Scroll-Expanding PR & Marketing Image Layer (anchor bounds -> full viewport) */}
          <div
            ref={imageClipRef}
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-forest will-change-[clip-path]"
          >
            <img
              ref={imageMediaRef}
              src={methodologyPrImg}
              alt="Veridian brand and PR strategists reviewing campaign storyboards, press lookbooks, and media analytics in the studio"
              loading="lazy"
              width="1280"
              height="720"
              className="size-full object-cover will-change-transform"
            />

            {/* Full-screen editorial caption revealed after zoom expansion */}
            <div
              ref={captionLayerRef}
              style={{ opacity: 0 }}
              className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 via-ink/25 to-transparent p-8 sm:p-12 lg:p-16"
            >
              <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.22em] text-mint uppercase">
                    The Veridian Method
                  </p>
                  <p className="mt-2 font-serif text-3xl text-paper sm:text-4xl lg:text-5xl">
                    Campaign discipline built for{' '}
                    <em className="italic text-mint">lasting relevance.</em>
                  </p>
                </div>
                <p className="text-xs font-medium tracking-[0.16em] text-paper/75 uppercase">
                  01 Listen · 02 Shape · 03 Amplify
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MethodologySection
