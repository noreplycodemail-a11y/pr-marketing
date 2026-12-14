import { aboutCulturePillars } from '../../data/pagesData'

const CulturePillarsBand = () => {
  return (
    <section className="relative overflow-x-clip bg-white py-20 text-ink lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal-on-scroll max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
            How We Think
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Four principles behind every{' '}
            <em className="italic text-[#C85600]">headline &amp; launch.</em>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutCulturePillars.map((pillar, idx) => (
            <article
              key={pillar.index}
              className={`reveal-on-scroll flex min-h-[250px] flex-col justify-between rounded-tl-[2.25rem] rounded-tr-2xl rounded-b-2xl p-7 shadow-[0_18px_44px_-22px_rgba(11,25,54,0.3)] transition-transform duration-300 hover:-translate-y-2 motion-reduce:transition-none ${pillar.theme} ${
                idx % 2 === 1 ? 'lg:translate-y-4' : ''
              }`}
            >
              <span className={`font-display text-3xl font-bold ${pillar.accent}`}>
                {pillar.index}
              </span>

              <div className="mt-8">
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed opacity-85">{pillar.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CulturePillarsBand
