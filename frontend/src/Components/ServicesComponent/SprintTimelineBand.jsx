import { sprintStages } from '../../data/pagesData'

const SprintTimelineBand = () => {
  return (
    <section className="relative overflow-hidden bg-mint py-20 text-ink lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-drift-slow absolute -top-24 right-1/4 size-80 rounded-full bg-white/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal-on-scroll flex flex-col justify-between gap-4 border-b border-ink/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-ink/75 uppercase">
              Launch Velocity
            </p>
            <h2 className="mt-2 font-display text-3xl leading-[1.1] font-bold tracking-tight text-ink sm:text-4xl">
              From kickoff to national press in{' '}
              <em className="italic underline decoration-brand decoration-2 underline-offset-4">
                six focused weeks.
              </em>
            </h2>
          </div>
          <p className="max-w-sm text-sm font-medium text-ink/80">
            Structured sprint cadences designed so momentum never stalls in review decks.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sprintStages.map((stage, idx) => (
            <article
              key={stage.step}
              className={`reveal-on-scroll group rounded-2xl border-2 border-ink bg-white p-6 shadow-[5px_5px_0_#0B1936] transition-transform duration-300 hover:-translate-y-1.5 motion-reduce:transition-none ${
                idx % 2 === 1 ? 'lg:translate-y-3' : ''
              }`}
            >
              <span className="inline-block rounded-full bg-brand px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-white uppercase">
                {stage.step}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/72">{stage.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SprintTimelineBand
