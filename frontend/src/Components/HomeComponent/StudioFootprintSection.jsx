import campaignCreatorImg from '../../assets/campaign-creator.jpg'
import campaignLaunchImg from '../../assets/campaign-launch.jpg'
import { studioLocations } from '../../data/homeData'

const StudioFootprintSection = () => {
  return (
    <section className="relative overflow-x-clip bg-ink py-20 text-paper lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal-on-scroll flex flex-col justify-between gap-6 border-b border-paper/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-mint uppercase">
              Global Desks
            </p>
            <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-[1.08] tracking-tight text-paper sm:text-5xl">
              One editorial desk across{' '}
              <em className="italic text-mint">three cultural capitals.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-paper/68">
            Regional press nuance backed by unified global campaign direction.
          </p>
        </div>

        {/* 3 Minimal City Columns */}
        <div className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-paper/14">
          {studioLocations.map((studio, idx) => (
            <div
              key={studio.city}
              className={`reveal-on-scroll sm:px-8 sm:first:pl-0 sm:last:pr-0 ${
                idx === 1 ? 'sm:pt-2' : ''
              }`}
            >
              <p className="text-[11px] font-semibold tracking-[0.18em] text-mint/80 uppercase">
                {studio.zone}
              </p>
              <h3 className="mt-2 font-serif text-3xl tracking-tight text-paper sm:text-4xl">
                {studio.city}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-paper/68">
                {studio.focus}
              </p>
            </div>
          ))}
        </div>

        {/* Scroll-Driven Clip-Wipe + Depth-Float Panoramic Strip */}
        <div className="mt-14 grid gap-6 md:grid-cols-12">
          <div className="reveal-clip-up overflow-hidden rounded-2xl bg-forest md:col-span-7">
            <img
              src={campaignLaunchImg}
              alt="Minimalist architectural exhibition and brand launch gallery with travertine plinths"
              loading="lazy"
              width="1280"
              height="720"
              className="parallax-media aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="reveal-clip-up scroll-float-depth overflow-hidden rounded-2xl bg-forest md:col-span-5 md:mt-10">
            <img
              src={campaignCreatorImg}
              alt="Creative production studio with cinema camera rig and forest-green backdrop"
              loading="lazy"
              width="1280"
              height="720"
              className="aspect-[16/10] size-full object-cover md:aspect-[4/3]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default StudioFootprintSection
