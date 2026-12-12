import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { engagementFaqs } from '../../data/homeData'

const EngagementFaqSection = () => {
  return (
    <section className="relative overflow-x-clip bg-paper py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Column */}
        <div className="lg:col-span-5">
          <div className="reveal-from-left lg:sticky lg:top-24">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Working Together
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Clear scope.{' '}
              <em className="italic text-brand">Senior counsel from day one.</em>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/70">
              How we structure launches, retainers, and measurable earned-media sprints.
            </p>
            <Link
              to="/contact"
              className="group mt-6 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <span>Request a Scope Deck</span>
              <FiArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>

        {/* Right Native Accessible Accordion */}
        <div className="veridian-faq reveal-from-right divide-y divide-ink/12 border-y border-ink/12 lg:col-span-7">
          {engagementFaqs.map((item, idx) => (
            <details key={item.question} open={idx === 0} className="group py-6">
              <summary className="flex cursor-pointer items-center gap-4 rounded-sm font-serif text-2xl leading-snug tracking-tight text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:text-[1.7rem]">
                <span>{item.question}</span>
              </summary>
              <p className="pt-3 pl-10 text-sm leading-relaxed text-ink/72">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EngagementFaqSection
