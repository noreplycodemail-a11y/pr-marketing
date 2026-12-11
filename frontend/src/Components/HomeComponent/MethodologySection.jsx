import agencyStudioImg from '../../assets/agency-studio.jpg'
import { methodologyPillars } from '../../data/homeData'

const MethodologySection = () => {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-paper lg:py-28">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="reveal-from-left lg:col-span-6">
          <div className="overflow-hidden rounded-2xl bg-forest">
            <img
              src={agencyStudioImg}
              alt="Minimalist Veridian agency studio boardroom with warm oak table and matte forest-green acoustic panels"
              loading="lazy"
              width="1200"
              height="900"
              className="parallax-media aspect-[4/3] w-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs tracking-[0.14em] text-paper/55 uppercase">
            Mumbai · Bengaluru · London
          </p>
        </div>

        <div className="reveal-from-right lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-mint uppercase">
            The Method
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-tight text-paper sm:text-5xl">
            Clarity before volume.{' '}
            <em className="italic text-mint">Culture before noise.</em>
          </h2>

          <ol className="mt-9 divide-y divide-paper/14 border-y border-paper/14">
            {methodologyPillars.map((pillar) => (
              <li
                key={pillar.step}
                className="group flex gap-5 py-5 transition-colors hover:bg-white/[0.02]"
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
        </div>
      </div>
    </section>
  )
}

export default MethodologySection
