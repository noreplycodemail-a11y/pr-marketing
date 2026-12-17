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
