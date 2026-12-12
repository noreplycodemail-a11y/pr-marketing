import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { caseStudies } from '../../data/homeData'

const panelHoverThemes = [
  {
    bg: 'hover:bg-brand focus-within:bg-brand',
    titleHover: 'group-hover:text-white group-focus-within:text-white',
    bodyHover: 'group-hover:text-white/90 group-focus-within:text-white/90',
    metaHover: 'group-hover:text-mint group-focus-within:text-mint',
    arrowHover:
      'group-hover:border-white group-hover:bg-white group-hover:text-ink group-focus-within:border-white group-focus-within:bg-white group-focus-within:text-ink',
  },
  {
    bg: 'hover:bg-mint focus-within:bg-mint',
    titleHover: 'group-hover:text-ink group-focus-within:text-ink',
    bodyHover: 'group-hover:text-ink/85 group-focus-within:text-ink/85',
    metaHover: 'group-hover:text-brand group-focus-within:text-brand',
    arrowHover:
      'group-hover:border-ink group-hover:bg-ink group-hover:text-mint group-focus-within:border-ink group-focus-within:bg-ink group-focus-within:text-mint',
  },
  {
    bg: 'hover:bg-ink focus-within:bg-ink',
    titleHover: 'group-hover:text-paper group-focus-within:text-paper',
    bodyHover: 'group-hover:text-paper/85 group-focus-within:text-paper/85',
    metaHover: 'group-hover:text-mint group-focus-within:text-mint',
    arrowHover:
      'group-hover:border-mint group-hover:bg-mint group-hover:text-ink group-focus-within:border-mint group-focus-within:bg-mint group-focus-within:text-ink',
  },
  {
    bg: 'hover:bg-forest focus-within:bg-forest',
    titleHover: 'group-hover:text-white group-focus-within:text-white',
    bodyHover: 'group-hover:text-paper/85 group-focus-within:text-paper/85',
    metaHover: 'group-hover:text-mint group-focus-within:text-mint',
    arrowHover:
      'group-hover:border-white group-hover:bg-white group-hover:text-ink group-focus-within:border-white group-focus-within:bg-white group-focus-within:text-ink',
  },
]

const panelTitles = [
  ['Brand', 'Narrative'],
  ['Cultural', 'Launch'],
  ['Creator', '& Film'],
  ['D2C &', 'Growth'],
]

const CampaignsSection = () => {
  return (
    <section className="relative overflow-x-clip bg-white pt-16 text-ink lg:pt-20">
      {/* Compact Header */}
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

        <Link
          to="/work"
          className="reveal-from-right inline-flex w-fit items-center gap-2 border-b border-ink/25 pb-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <span>View All Case Studies</span>
          <FiArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      {/* 4-Column Full-Bleed Interactive Hover-Color Panels */}
      <div className="grid grid-cols-1 divide-y divide-ink/10 border-t border-ink/10 md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:divide-y-0">
        {caseStudies.map((study, idx) => {
          const theme = panelHoverThemes[idx % panelHoverThemes.length]
          const [line1, line2] = panelTitles[idx] ?? [study.sector, '']

          return (
            <Link
              key={study.id}
              to="/work"
              aria-label={`${line1} ${line2} — ${study.client}: ${study.title}`}
              className={`group relative flex min-h-[340px] flex-col items-center justify-between bg-white px-7 py-14 text-center transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none lg:min-h-[520px] lg:px-8 lg:py-20 ${theme.bg}`}
            >
              {/* Top spacer for vertical optical centering on desktop */}
              <span aria-hidden="true" className="hidden lg:block lg:h-4" />

              {/* Centered Display Title + Hover-Revealed Campaign Story */}
              <div className="my-auto flex flex-col items-center">
                <h3
                  className={`font-sans text-3xl leading-[1.12] font-bold tracking-tight text-ink/25 transition-colors duration-300 motion-reduce:transition-none sm:text-4xl ${theme.titleHover}`}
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
