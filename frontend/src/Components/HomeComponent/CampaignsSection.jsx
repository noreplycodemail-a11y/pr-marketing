import { useEffect, useRef } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { caseStudies } from '../../data/homeData'

const panelHoverThemes = [
  {
    bg: 'hover:bg-brand focus-within:bg-brand',
    titleHover: 'group-hover:text-white group-focus-within:text-white',
    bodyHover: 'group-hover:text-white/90 group-focus-within:text-white/90',
    metaHover: 'group-hover:text-mint group-focus-within:text-mint',
    indexHover: 'group-hover:text-white/60 group-focus-within:text-white/60',
    arrowHover:
      'group-hover:border-white group-hover:bg-white group-hover:text-ink group-focus-within:border-white group-focus-within:bg-white group-focus-within:text-ink',
  },
  {
    bg: 'hover:bg-mint focus-within:bg-mint',
    titleHover: 'group-hover:text-ink group-focus-within:text-ink',
    bodyHover: 'group-hover:text-ink/85 group-focus-within:text-ink/85',
    metaHover: 'group-hover:text-ink group-focus-within:text-ink',
    indexHover: 'group-hover:text-ink/60 group-focus-within:text-ink/60',
    arrowHover:
      'group-hover:border-ink group-hover:bg-ink group-hover:text-mint group-focus-within:border-ink group-focus-within:bg-ink group-focus-within:text-mint',
  },
  {
    bg: 'hover:bg-ink focus-within:bg-ink',
    titleHover: 'group-hover:text-paper group-focus-within:text-paper',
    bodyHover: 'group-hover:text-paper/85 group-focus-within:text-paper/85',
    metaHover: 'group-hover:text-mint group-focus-within:text-mint',
    indexHover: 'group-hover:text-paper/55 group-focus-within:text-paper/55',
    arrowHover:
      'group-hover:border-mint group-hover:bg-mint group-hover:text-ink group-focus-within:border-mint group-focus-within:bg-mint group-focus-within:text-ink',
  },
  {
    bg: 'hover:bg-forest focus-within:bg-forest',
    titleHover: 'group-hover:text-white group-focus-within:text-white',
    bodyHover: 'group-hover:text-paper/85 group-focus-within:text-paper/85',
    metaHover: 'group-hover:text-mint group-focus-within:text-mint',
    indexHover: 'group-hover:text-paper/55 group-focus-within:text-paper/55',
    arrowHover:
      'group-hover:border-white group-hover:bg-white group-hover:text-ink group-focus-within:border-white group-focus-within:bg-white group-focus-within:text-ink',
  },
]

const panelTitles = [
  ['Brand', 'Narrative'],
  ['Cultural', 'Launch'],
  ['Creator', '& Film'],
  ['D2C &', 'Growth'],
  ['Tech &', 'AI PR'],
  ['Fintech', 'Trust'],
  ['Climate', '& ESG'],
]

const clamp = (val, min, max) => Math.min(max, Math.max(min, val))

const CampaignsSection = () => {
  const railRef = useRef(null)
  const targetScrollRef = useRef(0)
  const currentScrollRef = useRef(0)
  const rafIdRef = useRef(null)
  const isScrubbingRef = useRef(false)

  useEffect(() => {
    const railEl = railRef.current
    if (!railEl) return

    currentScrollRef.current = railEl.scrollLeft
    targetScrollRef.current = railEl.scrollLeft

    return () => {
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current)
    }
  }, [])

  const startLerpLoop = () => {
    if (rafIdRef.current !== null) return

    const step = () => {
      const railEl = railRef.current
      if (!railEl) {
        rafIdRef.current = null
        return
      }

      const diff = targetScrollRef.current - currentScrollRef.current
      if (Math.abs(diff) < 0.6) {
        currentScrollRef.current = targetScrollRef.current
        railEl.scrollLeft = currentScrollRef.current
        rafIdRef.current = null
        return
      }

      currentScrollRef.current += diff * 0.1
      railEl.scrollLeft = currentScrollRef.current
      rafIdRef.current = requestAnimationFrame(step)
    }

    rafIdRef.current = requestAnimationFrame(step)
  }

  const handlePointerMove = (event) => {
    const railEl = railRef.current
    if (!railEl || typeof window === 'undefined') return
    if (
      event.pointerType !== 'mouse' ||
      !window.matchMedia('(hover: hover)').matches ||
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    ) {
      return
    }

    const maxScroll = railEl.scrollWidth - railEl.clientWidth
    if (maxScroll <= 0) return

    const rect = railEl.getBoundingClientRect()
    const normalized = (event.clientX - rect.left) / Math.max(1, rect.width)
    // Gentle 8% edge buffers so cards #1 and #7 align cleanly near either side
    const progress = clamp((normalized - 0.08) / 0.84, 0, 1)

    if (!isScrubbingRef.current) {
      currentScrollRef.current = railEl.scrollLeft
      isScrubbingRef.current = true
    }

    targetScrollRef.current = progress * maxScroll
    startLerpLoop()
  }

  const handlePointerLeave = () => {
    isScrubbingRef.current = false
  }

  const stepRail = (direction) => {
    const railEl = railRef.current
    if (!railEl) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const stepDistance = Math.max(280, Math.round(railEl.clientWidth * 0.34))
    const maxScroll = Math.max(0, railEl.scrollWidth - railEl.clientWidth)
    const nextScroll = clamp(railEl.scrollLeft + direction * stepDistance, 0, maxScroll)

    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current)
      rafIdRef.current = null
    }

    currentScrollRef.current = nextScroll
    targetScrollRef.current = nextScroll
    railEl.scrollTo({
      left: nextScroll,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }

  return (
    <section className="relative overflow-x-clip bg-white pt-16 text-ink lg:pt-20">
      {/* Compact Header + Rail Step Controls */}
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 pb-12 sm:px-8 lg:flex-row lg:items-end">
        <div className="reveal-from-left">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
            Selected Work
          </p>
          <h2 className="mt-2 font-serif text-3xl leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Campaigns shaped for{' '}
            <em className="italic text-brand">cultural impact.</em>
          </h2>
        </div>

        <div className="reveal-from-right flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepRail(-1)}
              aria-label="Scroll case studies left"
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-ink/20 bg-white text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <FiArrowLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => stepRail(1)}
              aria-label="Scroll case studies right"
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-ink/20 bg-white text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <FiArrowRight aria-hidden="true" className="size-4" />
            </button>
          </div>

          <Link
            to="/work"
            className="inline-flex w-fit items-center gap-2 border-b border-ink/25 pb-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <span>View All Case Studies</span>
            <FiArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* Horizontal Cursor-Scrub Interactive Panels (hover cursor L<->R glides rail smoothly) */}
      <div
        ref={railRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="no-scrollbar flex overflow-x-auto divide-x divide-ink/10 border-t border-ink/10"
      >
        {caseStudies.map((study, idx) => {
          const theme = panelHoverThemes[idx % panelHoverThemes.length]
          const [line1, line2] = panelTitles[idx] ?? [study.sector, '']

          return (
            <Link
              key={study.id}
              to={study.serviceTo}
              aria-label={`${line1} ${line2} — ${study.client}: ${study.title}`}
              className={`group relative flex min-h-[360px] w-[82vw] shrink-0 flex-col items-center justify-between bg-white px-7 py-14 text-center transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none sm:w-[46vw] md:w-[34vw] lg:min-h-[520px] lg:w-[27vw] lg:px-8 lg:py-20 ${theme.bg}`}
            >
              {/* Subtle Card Index */}
              <span
                className={`text-[11px] font-semibold tracking-[0.2em] text-ink/35 transition-colors duration-300 ${theme.indexHover}`}
              >
                0{idx + 1}
              </span>

              {/* Centered Display Title + Hover-Revealed Campaign Story */}
              <div className="my-auto flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none">
                <h3
                  className={`font-sans text-3xl leading-[1.12] font-bold tracking-tight text-ink/28 transition-colors duration-300 motion-reduce:transition-none sm:text-4xl ${theme.titleHover}`}
                >
                  <span className="block">{line1}</span>
                  <span className="block">{line2}</span>
                </h3>

                <div className="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-within:grid-rows-[1fr] lg:group-focus-within:opacity-100">
                  <div className="overflow-hidden">
                    <p
                      className={`mt-5 text-[11px] font-semibold tracking-[0.16em] text-brand uppercase transition-colors duration-300 ${theme.metaHover}`}
                    >
                      {study.client} · {study.metric}
                    </p>
                    <p
                      className={`mx-auto mt-2.5 max-w-[26ch] text-sm leading-relaxed text-ink/70 transition-colors duration-300 ${theme.bodyHover}`}
                    >
                      {study.story}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Circular Arrow Indicator */}
              <span
                aria-hidden="true"
                className={`mt-8 grid size-11 place-items-center rounded-full border border-ink/20 bg-white text-ink transition-all duration-300 group-hover:scale-110 motion-reduce:transition-none ${theme.arrowHover}`}
              >
                <FiArrowRight className="size-4" />
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default CampaignsSection
