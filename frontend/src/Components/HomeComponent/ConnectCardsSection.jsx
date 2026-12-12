import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const actionCards = [
  {
    id: 'proposal',
    title: 'Ready to become the voice every editor is quoting?',
    action: 'Request a proposal.',
    to: '/contact',
    cardClasses: 'bg-brand text-white',
    actionClasses: 'text-[#FFD8AD]',
    illustration: (
      <svg viewBox="0 0 220 150" fill="none" className="h-36 w-full">
        {/* Speech bubble + broadcast mic */}
        <path
          d="M108 26H196V90H148L128 110V90H108V26Z"
          stroke="#FFA646"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <line x1="126" y1="50" x2="176" y2="50" stroke="#FFA646" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="126" y1="66" x2="162" y2="66" stroke="#FFA646" strokeWidth="3.5" strokeLinecap="round" />
        {/* Stylized PR presenter silhouette */}
        <circle cx="72" cy="76" r="24" fill="#F7F9FC" stroke="#0B1936" strokeWidth="3.5" />
        <path
          d="M30 150C30 121 48 104 72 104C96 104 114 121 114 150"
          fill="#F7F9FC"
          stroke="#0B1936"
          strokeWidth="3.5"
        />
        {/* Studio shades */}
        <rect x="56" y="70" width="14" height="8" rx="2" fill="#0B1936" />
        <rect x="74" y="70" width="14" height="8" rx="2" fill="#0B1936" />
        <line x1="70" y1="74" x2="74" y2="74" stroke="#0B1936" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    id: 'collective',
    title: 'Looking for the room where your sharpest work happens?',
    action: 'Join the collective.',
    to: '/about',
    cardClasses: 'bg-ink text-paper',
    actionClasses: 'text-mint',
    illustration: (
      <svg viewBox="0 0 220 150" fill="none" className="h-36 w-full">
        {/* Floating editorial dialogue frames */}
        <rect
          x="22"
          y="26"
          width="74"
          height="52"
          rx="8"
          stroke="#FFA646"
          strokeWidth="3"
        />
        <circle cx="158" cy="48" r="26" stroke="#FFA646" strokeWidth="3" />
        {/* Strategist portrait silhouette */}
        <circle cx="108" cy="80" r="23" fill="#F7F9FC" stroke="#1D4ED8" strokeWidth="3.5" />
        <path
          d="M62 150C64 120 82 105 108 105C134 105 152 120 154 150"
          fill="#F7F9FC"
          stroke="#1D4ED8"
          strokeWidth="3.5"
        />
        <circle cx="98" cy="78" r="7" stroke="#0B1936" strokeWidth="3" />
        <circle cx="118" cy="78" r="7" stroke="#0B1936" strokeWidth="3" />
        <line x1="105" y1="78" x2="111" y2="78" stroke="#0B1936" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    id: 'dispatches',
    title: 'Curious what shapes modern brand storytelling next?',
    action: 'Explore our insights.',
    to: '/work',
    cardClasses: 'bg-mint text-ink',
    actionClasses: 'text-ink font-semibold',
    illustration: (
      <svg viewBox="0 0 220 150" fill="none" className="h-36 w-full">
        {/* Envelopes & creative spark bulb */}
        <rect
          x="132"
          y="30"
          width="58"
          height="42"
          rx="4"
          stroke="#1D4ED8"
          strokeWidth="3"
        />
        <path d="M134 32L161 54L188 32" stroke="#1D4ED8" strokeWidth="3" strokeLinejoin="round" />
        <rect
          x="110"
          y="74"
          width="48"
          height="34"
          rx="4"
          stroke="#1D4ED8"
          strokeWidth="3"
        />
        <path d="M112 76L134 94L156 76" stroke="#1D4ED8" strokeWidth="3" strokeLinejoin="round" />
        {/* Lightbulb creative director */}
        <circle cx="70" cy="64" r="18" fill="#F7F9FC" stroke="#0B1936" strokeWidth="3.5" />
        <path d="M63 82H77V92H63V82Z" fill="#1D4ED8" stroke="#0B1936" strokeWidth="2.5" />
        <path
          d="M28 150L44 102H96L112 150"
          fill="#F7F9FC"
          stroke="#0B1936"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
]

const ConnectCardsSection = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-14 pb-24 text-ink lg:pt-20 lg:pb-28">
      {/* Subtle dashed flight paths & floating origami planes */}
      <div aria-hidden="true" className="pointer-events-none mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative h-20 w-full overflow-visible sm:h-24">
          <svg
            viewBox="0 0 1200 100"
            fill="none"
            preserveAspectRatio="none"
            className="h-full w-full text-ink/20"
          >
            <path
              d="M0 24C140 85 320 12 520 54C710 92 920 18 1200 66"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 7"
            />
          </svg>

          {/* Left floating plane */}
          <svg
            viewBox="0 0 64 40"
            fill="none"
            style={{ '--doodle-rot': '-8deg' }}
            className="doodle-float-a absolute top-2 left-[28%] size-11 text-brand sm:size-13"
          >
            <path
              d="M4 20L58 6L36 34L26 22L4 20Z"
              fill="#F7F9FC"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line x1="26" y1="22" x2="58" y2="6" stroke="currentColor" strokeWidth="2" />
          </svg>

          {/* Right floating plane */}
          <svg
            viewBox="0 0 64 40"
            fill="none"
            style={{ '--doodle-rot': '10deg' }}
            className="doodle-float-b absolute right-[10%] bottom-1 size-12 text-brand sm:size-14"
          >
            <path
              d="M4 20L58 6L36 34L26 22L4 20Z"
              fill="#FFA646"
              stroke="#0B1936"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line x1="26" y1="22" x2="58" y2="6" stroke="#0B1936" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* 3 Asymmetric Rounded Colored Action Cards */}
      <div className="relative mx-auto mt-2 grid max-w-6xl gap-7 px-5 sm:px-8 md:grid-cols-3 lg:gap-9">
        {actionCards.map((card, idx) => (
          <Link
            key={card.id}
            to={card.to}
            className={`group ${
              idx === 0 ? 'reveal-from-left' : idx === 2 ? 'reveal-from-right' : 'reveal-on-scroll'
            } flex min-h-[390px] flex-col justify-between overflow-hidden rounded-tl-[2.75rem] rounded-tr-2xl rounded-b-2xl pt-9 shadow-[0_20px_48px_-28px_rgba(11,25,54,0.35)] transition-transform duration-300 hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none lg:min-h-[430px] ${card.cardClasses}`}
          >
            <div className="px-7 sm:px-8">
              <h3 className="font-sans text-xl leading-[1.3] font-bold tracking-tight sm:text-2xl">
                {card.title}
              </h3>

              <p
                className={`mt-4 inline-flex items-center gap-1.5 text-sm font-medium ${card.actionClasses}`}
              >
                <span>{card.action}</span>
                <FiArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                />
              </p>
            </div>

            <div
              aria-hidden="true"
              className="mt-6 px-4 transition-transform duration-300 ease-out group-hover:translate-y-[-4px] group-hover:scale-[1.03] motion-reduce:transition-none"
            >
              {card.illustration}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ConnectCardsSection
