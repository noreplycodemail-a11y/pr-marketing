import campaignCreatorImg from '../assets/campaign-creator.jpg'
import campaignLaunchImg from '../assets/campaign-launch.jpg'
import campaignPressImg from '../assets/campaign-press.jpg'
import caseFintechImg from '../assets/case-fintech.jpg'
import caseTechImg from '../assets/case-tech.jpg'
import earnedPressImg from '../assets/earned-press.jpg'
import heroPrStudioImg from '../assets/hero-pr-studio.jpg'
import methodologyPrImg from '../assets/methodology-pr-marketing.jpg'

export const serviceDisciplines = [
  {
    id: 'strategic-pr',
    index: '01',
    shortLabel: 'Strategic PR',
    title: 'Strategic PR & Tier-1 Media Relations',
    summary:
      'Editorial storytelling, executive positioning, and business press placements engineered to establish undisputed category authority.',
    deliverables: [
      'Category narrative & founder point-of-view architecture',
      'Tier-1 business, tech & lifestyle media briefings',
      'Series funding & flagship milestone press rollouts',
      'Monthly share-of-voice & sentiment attribution',
    ],
    metric: '45+ Tier-1 Placements / Launch',
    cadence: '2-Week Sprint Kickoff',
    image: campaignPressImg,
    alt: 'Hardcover brand books and printed editorial proofs on travertine stone',
  },
  {
    id: 'brand-campaigns',
    index: '02',
    shortLabel: 'Brand Campaigns',
    title: 'Integrated Brand & Launch Campaigns',
    summary:
      'Cross-channel flagship launches connecting earned media buzz, architectural pop-ups, and digital storytelling under one bold idea.',
    deliverables: [
      'Campaign visual concept & launch creative direction',
      'Experiential press previews & flagship exhibitions',
      'Multi-channel rollout calendars across press & social',
      'Retail & consumer media gifting programs',
    ],
    metric: '18M+ Average Launch Reach',
    cadence: '4–6 Week Launch Window',
    image: campaignLaunchImg,
    alt: 'Minimalist architectural gallery arches and exhibition plinths',
  },
  {
    id: 'creator-social',
    index: '03',
    shortLabel: 'Creator & Film',
    title: 'Creator Culture, Brand Films & Social Lab',
    summary:
      'High-trust creator collaborations, documentary founder films, and fast-moving social campaigns crafted for organic shareability.',
    deliverables: [
      'Curated creator & cultural tastemaker rosters',
      'Founder documentary & product launch films',
      'Real-time newsroom & cultural moment jacking',
      'Full-funnel organic discovery & search lift',
    ],
    metric: '3.2x Inbound Pipeline Lift',
    cadence: 'Always-On Studio Pod',
    image: campaignCreatorImg,
    alt: 'Production cinema camera and key light setup in studio',
  },
  {
    id: 'corporate-counsel',
    index: '04',
    shortLabel: 'Crisis & Growth',
    title: 'Corporate Reputation, Policy & Crisis Counsel',
    summary:
      'Senior stakeholder counsel, rapid-response newsroom preparedness, and enterprise trust systems for high-stakes inflection points.',
    deliverables: [
      '24/7 crisis simulation & rapid-response playbooks',
      'Media training for founders & C-suite spokespersons',
      'Policy, ESG & institutional stakeholder briefings',
      'Cross-border communications across IN, UK & APAC',
    ],
    metric: '94% Multi-Year Retention',
    cadence: 'Dedicated Senior Desk',
    image: caseFintechImg,
    alt: 'Architectural emerald glass tiles and dark slate blocks on stone',
  },
]

export const sprintStages = [
  {
    step: 'WEEK 01–02',
    title: 'Listen & Audit',
    summary: 'Deep competitor share-of-voice mapping, journalist sentiment check, and narrative gap discovery.',
  },
  {
    step: 'WEEK 03',
    title: 'Story & Asset Kit',
    summary: 'Message pillars, press-ready founder essays, creator moodboards, and visual campaign kits.',
  },
  {
    step: 'WEEK 04–06',
    title: 'Multi-Channel Surge',
    summary: 'Coordinated tier-1 embargoes, creator premieres, and experiential showcases firing together.',
  },
  {
    step: 'ONGOING',
    title: 'Compound Proof',
    summary: 'Weekly press velocity telemetry, search demand attribution, and next-wave cultural hooks.',
  },
]

export const workHighlightsTicker = [
  '45+ TIER-1 PLACEMENTS',
  '18M+ LAUNCH REACH',
  '+340% SHARE OF VOICE',
  '3.2X INBOUND PIPELINE',
  '92% POSITIVE SENTIMENT',
  'MUMBAI · BENGALURU · LONDON',
]

export const aboutCulturePillars = [
  {
    index: '01',
    title: 'Brand Builders First',
    summary: 'We treat every client brief like our own category-defining company launch—no generic PR templates.',
    theme: 'bg-brand text-white',
    accent: 'text-[#FFD8AD]',
  },
  {
    index: '02',
    title: 'Earned Over Bought',
    summary: 'Credibility sticks when editors, creators, and customers choose to share your story organically.',
    theme: 'bg-mint text-ink',
    accent: 'text-ink/80',
  },
  {
    index: '03',
    title: 'Tech Meets Craft',
    summary: 'Data-backed trend radar meets cinema-grade production and crisp editorial typography.',
    theme: 'bg-ink text-paper',
    accent: 'text-mint',
  },
  {
    index: '04',
    title: 'Senior-Led Always',
    summary: 'Every pitch, film frame, and crisis briefing is guided directly by veteran strategists from day one.',
    theme: 'bg-forest text-paper',
    accent: 'text-mint',
  },
]

export const aboutStudioDesks = [
  {
    city: 'Mumbai',
    zone: 'IST · UTC+5:30',
    headline: 'Capital Markets, Consumer Brands & National Business Press',
    summary:
      'Our flagship newsroom leading national editorial campaigns, luxury retail unveilings, and founder reputation programs.',
    address: 'Lower Parel Creative District, Mumbai',
    image: heroPrStudioImg,
    alt: 'CCWS Academy strategists collaborating inside the Mumbai studio',
  },
  {
    city: 'Bengaluru',
    zone: 'IST · UTC+5:30',
    headline: 'Deep Tech, SaaS Narratives & AI Category Leadership',
    summary:
      'Dedicated enterprise storytelling pod translating complex product breakthroughs into headlines for global tech buyers and VCs.',
    address: 'Indiranagar 100 Feet Road, Bengaluru',
    image: methodologyPrImg,
    alt: 'Strategists reviewing campaign analytics and storyboards in Bengaluru',
  },
  {
    city: 'London',
    zone: 'GMT · UTC+0',
    headline: 'Global Editorial Desk & Cross-Border Market Entry',
    summary:
      'Bridging South Asian and European media ecosystems for founders expanding across international press and cultural hubs.',
    address: 'Clerkenwell Design Quarter, London',
    image: campaignLaunchImg,
    alt: 'Minimalist architectural gallery and press showcase space in London',
  },
]

export const aboutCollectivePods = [
  {
    index: '01',
    pod: 'Strategy & Narrative',
    focus: 'Category Framing · Founder Voice',
    summary: 'Architecting clear positioning frameworks before a single headline or campaign film goes live.',
    image: campaignPressImg,
    alt: 'Printed brand books and editorial proofs on warm stone table',
  },
  {
    index: '02',
    pod: 'Earned Press Desk',
    focus: 'Business · Tech · Culture Media',
    summary: 'Direct editorial relationships turning company milestones into front-page authority.',
    image: earnedPressImg,
    alt: 'Broadsheet newspapers and dark bound press monograph in studio daylight',
  },
  {
    index: '03',
    pod: 'Creator & Film Lab',
    focus: 'Brand Films · Cultural Pods',
    summary: 'Cinema-grade production crews and creator networks driving high-trust organic discovery.',
    image: campaignCreatorImg,
    alt: 'Production cinema camera and key lighting inside the creative studio',
  },
  {
    index: '04',
    pod: 'Growth Telemetry',
    focus: 'Share of Voice · Search Lift',
    summary: 'Connecting every earned mention and launch wave to measurable commercial momentum.',
    image: caseTechImg,
    alt: 'Brushed aluminum ribbons catching architectural blue and orange studio light',
  },
]

export const aboutMilestones = [
  {
    year: '2021',
    title: 'Studio Founded in Mumbai',
    metric: '12 Founding Partners',
    summary:
      'Started with a focused senior editorial room determined to replace noisy PR blasts with sharp, story-first brand launches.',
  },
  {
    year: '2023',
    title: 'Creator & Film Wing Launched',
    metric: '60+ Integrated Campaigns',
    summary:
      'Expanded into Bengaluru with in-house directors, designers, and cultural producers uniting earned press with social films.',
  },
  {
    year: '2025',
    title: 'Global Desk Opened in London',
    metric: '42B+ Earned Impressions',
    summary:
      'Connected Indian founders and global enterprise challengers across UK, European, and Asian tier-one business publications.',
  },
  {
    year: '2026',
    title: 'CCWS Academy Collective',
    metric: '140+ Launches & Counting',
    summary:
      'Bringing together 45+ strategists, creative technologists, and storytellers under one bold Royal Blue & Orange roof.',
  },
]

export const contactEngagementScopes = [
  { id: 'launch-sprint', label: '90-Day Brand Launch Sprint' },
  { id: 'pr-retainer', label: 'Integrated PR & Media Retainer' },
  { id: 'creator-film', label: 'Creator & Brand Film Campaign' },
  { id: 'crisis-exec', label: 'Executive & Crisis Counsel' },
]

export const contactServiceOptions = [
  { id: 'svc-pr', label: 'Strategic PR & Media' },
  { id: 'svc-brand', label: 'Brand Launch Campaigns' },
  { id: 'svc-creator', label: 'Creator & Social Films' },
  { id: 'svc-intel', label: 'Analytics & Category Audit' },
]

export const workCampaignBreakdowns = [
  {
    id: 'solenne-breakdown',
    client: 'Solenne Maison',
    tag: 'Luxury & Cultural Launch',
    metric: '18M+ Reach',
    timeframe: '6-Week Sprint',
    challenge:
      'Entering a saturated luxury retail calendar without sounding like another paid showroom opening.',
    strategy:
      'Transformed a private travertine exhibition into an invite-only editorial preview for design critics and collectors.',
    outcome:
      'Secured 34 international design features, sold-out opening weekend previews, and 18M+ organic impressions.',
    image: campaignLaunchImg,
    alt: 'Minimalist architectural gallery arches prepared for Solenne Maison brand preview',
  },
  {
    id: 'kairo-breakdown',
    client: 'Kairo Labs',
    tag: 'Enterprise AI Positioning',
    metric: '28 Briefings',
    timeframe: '8-Week Sprint',
    challenge:
      'Deep infrastructure benchmarks were too technical for mainstream business press and C-suite buyers.',
    strategy:
      'Reframed product velocity into an executive AI Readiness Index backed by crisp founder essays and live briefings.',
    outcome:
      '28 Tier-1 journalist briefings across IN, UK & US press, driving 2.9x enterprise inbound demo requests.',
    image: caseTechImg,
    alt: 'Brushed metallic studio sculpture representing Kairo Labs AI narrative',
  },
  {
    id: 'kestrel-breakdown',
    client: 'Kestrel Pay',
    tag: 'Series C Trust Engine',
    metric: '4.1x Voice',
    timeframe: 'Quarter Rollout',
    challenge:
      'High-growth fintech needed institutional merchant trust and category authority ahead of expansion.',
    strategy:
      'Synchronized funding announcement embargoes with merchant impact films and regulatory thought leadership.',
    outcome:
      '4.1x share-of-voice surge against category peers and 92% positive sentiment across business publications.',
    image: caseFintechImg,
    alt: 'Translucent architectural glass and dark slate tiles representing fintech trust',
  },
]

export const workRecognitionAwards = [
  {
    index: '01',
    year: '2026',
    title: 'Integrated Brand Launch of the Year',
    body: 'South Asia PR & Creative Forum · Solenne Maison',
    impact: '18M+ Earned Reach',
  },
  {
    index: '02',
    year: '2025',
    title: 'Best Tech & AI Narrative Architecture',
    body: 'Digital Comms Summit · Kairo Labs',
    impact: '28 Global Briefings',
  },
  {
    index: '03',
    year: '2025',
    title: 'Gold · Creator Culture & Film Lab',
    body: 'Brand Storytelling Collective · Vela Studio',
    impact: '3.2x Inbound Pipeline',
  },
  {
    index: '04',
    year: '2024',
    title: 'Corporate Trust & Series C Counsel',
    body: 'Financial Media Excellence · Kestrel Pay',
    impact: '4.1x Share of Voice',
  },
]

export const workMediaOutlets = [
  'Vogue Business',
  'Financial Times',
  'Architectural Digest',
  'TechCrunch',
  'The Economic Times',
  'Wallpaper*',
  'Mint Lounge',
  'Forbes India',
]

export const serviceWingDetails = {
  'brand-studio': {
    headline: 'Positioning systems built for category leadership.',
    heroStat: '45+',
    heroStatLabel: 'Brand Narratives Shipped',
    cadence: '4–6 Week Foundation Sprint',
    idealFor: ['Series A–C Challengers', 'Rebranding Enterprises', 'Founder-Led D2C'],
    deliverables: [
      {
        title: 'Category Narrative & Positioning',
        detail: 'White-space mapping, sharpest competitive wedge, and unified verbal DNA across decks and press.',
      },
      {
        title: 'Visual Identity & Print Craft',
        detail: 'Editorial typography, tactile brand monographs, and crisp design systems built to stand apart.',
      },
      {
        title: 'Executive Point-of-View Playbooks',
        detail: 'Bylined essays, keynote storylines, and investor messaging ready for tier-one rooms.',
      },
      {
        title: 'Go-To-Market Story Kits',
        detail: 'Cross-channel launch assets connecting product truth with cultural relevance.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Audit Whitespace',
        summary: 'Decode competitor sameness and uncover the cultural tension your brand can own.',
      },
      {
        step: '02',
        title: 'Architect Story',
        summary: 'Write the core brand manifesto, visual language, and spokesperson narrative pillars.',
      },
      {
        step: '03',
        title: 'Deploy & Scale',
        summary: 'Roll out across flagship press kits, digital surfaces, and internal brand teams.',
      },
    ],
    caseProof: {
      client: 'Aurelia Capital',
      metric: '45 Tier-1 Features',
      summary: 'Transformed an annual investment thesis into a celebrated hardcover monograph and business press wave.',
    },
  },
  'creator-connect': {
    headline: 'Trusted voices turning campaigns into culture.',
    heroStat: '3.2x',
    heroStatLabel: 'Organic Inbound Lift',
    cadence: 'Monthly & Launch Pods',
    idealFor: ['Consumer & Beauty', 'Lifestyle Tech', 'Culture-First Brands'],
    deliverables: [
      {
        title: 'Curated Creator Intelligence',
        detail: 'High-trust talent matching focused on genuine audience affinity over vanity reach.',
      },
      {
        title: 'Editorial Seeding & Gifting',
        detail: 'Bespoke unboxing moments and private studio previews engineered for authentic shares.',
      },
      {
        title: 'Co-Created Documentary Stories',
        detail: 'Long-form and short-form storytelling arcs featuring real founders and tastemakers.',
      },
      {
        title: 'Sentiment & Salience Tracking',
        detail: 'Real-time comment velocity, save rates, and organic search lift attribution.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Map Subcultures',
        summary: 'Identify high-credibility voices shaping conversations inside your core buyer community.',
      },
      {
        step: '02',
        title: 'Co-Direct Briefs',
        summary: 'Replace rigid scripts with sharp creative hooks that match each creator’s natural cadence.',
      },
      {
        step: '03',
        title: 'Amplify Momentum',
        summary: 'Sync creator drops with earned press embargoes for compounded cultural reach.',
      },
    ],
    caseProof: {
      client: 'Vela Studio',
      metric: '3.2x Inbound Pipeline',
      summary: 'Paired 18 design and filmmaking creators with a founder mini-doc series driving organic discovery.',
    },
  },
  'pulse-digital': {
    headline: 'Fast, cinema-grade films and social ecosystems.',
    heroStat: '14M+',
    heroStatLabel: 'Organic Video Views',
    cadence: '2-Week Rapid Production',
    idealFor: ['Product Drops', 'Employer Branding', 'Always-On Social'],
    deliverables: [
      {
        title: 'Founder & Product Launch Films',
        detail: 'Clean, architectural cinema-grade hero films tailored for web, press, and vertical feeds.',
      },
      {
        title: 'Real-Time Cultural Newsroom',
        detail: 'Fast-turnaround reactive formats built to capture trending conversations with taste.',
      },
      {
        title: 'Modular Campaign Motion Kits',
        detail: 'Cohesive typography-in-motion reels, teasers, and social carousels built for retention.',
      },
      {
        title: 'Platform-Native Distribution',
        detail: 'Format optimization across LinkedIn, Instagram, YouTube Shorts, and digital PR embeds.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Visual Hooks',
        summary: 'Craft thumb-stopping visual concepts and 3-second opening frames engineered for watch time.',
      },
      {
        step: '02',
        title: 'Studio Production',
        summary: 'Shoot clean lighting, crisp audio, and motion graphics inside our in-house production desk.',
      },
      {
        step: '03',
        title: 'Iterative Drops',
        summary: 'Ship weekly creative cuts guided by live retention curves and audience share signals.',
      },
    ],
    caseProof: {
      client: 'Kairo Labs',
      metric: '28 Global Briefings',
      summary: 'Launched modular product demo films that anchored global press coverage and social shares.',
    },
  },
  'global-press-desk': {
    headline: 'Front-page authority across IN, UK & global desks.',
    heroStat: '42B+',
    heroStatLabel: 'Earned Media Impressions',
    cadence: 'Ongoing Retainer & Embargoes',
    idealFor: ['Funding Milestones', 'Global Expansion', 'C-Suite Authority'],
    deliverables: [
      {
        title: 'Tier-1 Journalist Briefings',
        detail: 'Direct 1:1 coffee chats and embargoed exclusives with business, tech, and culture editors.',
      },
      {
        title: 'Series Funding & IPO Rollouts',
        detail: 'Precision timing and stakeholder alignment across investor, customer, and press headlines.',
      },
      {
        title: 'Broadcast & Keynote Coaching',
        detail: 'Hands-on media training preparing founders for live interviews and sharp questions.',
      },
      {
        title: 'Crisis & Reputation Defense',
        detail: '24/7 senior counsel with calm holding statements and rapid-response playbooks.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Angle Calibration',
        summary: 'Turn internal milestones into newsroom-worthy stories aligned with live macro trends.',
      },
      {
        step: '02',
        title: 'Embargo Precision',
        summary: 'Coordinate exclusives across Mumbai, Bengaluru, and London beat reporters.',
      },
      {
        step: '03',
        title: 'Compounded Trust',
        summary: 'Convert one-off announcements into recurring expert commentary and category citations.',
      },
    ],
    caseProof: {
      client: 'Kestrel Pay',
      metric: '4.1x Share of Voice',
      summary: 'Rebuilt B2B payment trust across Tier-1 business publications ahead of national scale-up.',
    },
  },
  experiential: {
    headline: 'Physical spaces built for headlines and advocacy.',
    heroStat: '18M+',
    heroStatLabel: 'Launch Week Reach',
    cadence: '6-Week Spatial Production',
    idealFor: ['Luxury Pop-Ups', 'Editorial Previews', 'Flagship Exhibitions'],
    deliverables: [
      {
        title: 'Architectural Pop-Up Design',
        detail: 'Minimalist spatial storytelling crafted to look extraordinary in press photography.',
      },
      {
        title: 'VIP Editor & Collector Previews',
        detail: 'Curated guest lists pairing senior journalists, tastemakers, and cultural leaders.',
      },
      {
        title: 'Sensory Brand Installations',
        detail: 'Custom lighting, tactile material tables, and interactive moments guests share organically.',
      },
      {
        title: 'Press-First Event Capture',
        detail: 'Instant on-site wire photography and video reels delivered before guests leave the room.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Spatial Concept',
        summary: 'Translate brand codes into physical architecture, lighting ratios, and flow.',
      },
      {
        step: '02',
        title: 'Curation & Build',
        summary: 'Manage fabrication, hospitality, and tailored media invitations end to end.',
      },
      {
        step: '03',
        title: 'Live Wire Surge',
        summary: 'Turn one evening offline into days of editorial photo essays and social momentum.',
      },
    ],
    caseProof: {
      client: 'Solenne Maison',
      metric: '18M+ Earned Reach',
      summary: 'Engineered an invitation-only travertine gallery preview covered by Wallpaper* and AD.',
    },
  },
  'growth-intel': {
    headline: 'Connecting every earned headline to measurable demand.',
    heroStat: '94%',
    heroStatLabel: 'Multi-Year Client Retention',
    cadence: 'Weekly Telemetry & Audits',
    idealFor: ['CMOs & Growth Leads', 'Competitive Benchmarking', 'ROI Attribution'],
    deliverables: [
      {
        title: 'Share-of-Voice Diagnostics',
        detail: 'Live comparison of press volume, headline prominence, and sentiment against category peers.',
      },
      {
        title: 'Earned-to-Search Attribution',
        detail: 'Tracking branded search spikes and direct traffic surges after every major press wave.',
      },
      {
        title: 'Quarterly Narrative Audits',
        detail: 'Clear evidence-based recommendations showing which angles convert attention into pipeline.',
      },
      {
        title: 'Executive Impact Dashboards',
        detail: 'Zero vanity metrics—board-ready reporting tying communications to commercial velocity.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Baseline Audit',
        summary: 'Benchmark existing brand perception, organic search share, and competitor media velocity.',
      },
      {
        step: '02',
        title: 'Signal Tracking',
        summary: 'Monitor live sentiment, journalist pickup, and referral demand during campaign sprints.',
      },
      {
        step: '03',
        title: 'Optimize & Compound',
        summary: 'Double down on winning stories to turn PR momentum into repeatable pipeline.',
      },
    ],
    caseProof: {
      client: 'NordGrid Energy',
      metric: '92% Positive Sentiment',
      summary: 'Guided policy messaging across 3 regions with weekly sentiment and stakeholder telemetry.',
    },
  },
}
