import campaignCreatorImg from '../assets/campaign-creator.jpg'
import campaignLaunchImg from '../assets/campaign-launch.jpg'
import campaignPressImg from '../assets/campaign-press.jpg'
import caseClimateImg from '../assets/case-climate.jpg'
import caseD2cImg from '../assets/case-d2c.jpg'
import caseFintechImg from '../assets/case-fintech.jpg'
import caseTechImg from '../assets/case-tech.jpg'

export const pressRibbonTop = [
  'EDITORIAL PRESS',
  'BRAND CAMPAIGNS',
  'CREATOR CULTURE',
  'MARKET LAUNCHES',
  'FOUNDER VOICE',
  'REPUTATION COUNSEL',
]

export const pressRibbonBottom = [
  '42B+ EARNED IMPRESSIONS',
  '140+ INTEGRATED CAMPAIGNS',
  '18 SECTORS',
  'MUMBAI · BENGALURU · LONDON',
  'PR & BRAND MARKETING',
  '94% CLIENT RETENTION',
]

export const capabilities = [
  {
    index: '01',
    title: 'Strategic PR & Media Relations',
    summary:
      'Editorial storytelling, Tier-1 press placements, and narrative architecture that define category leadership.',
  },
  {
    index: '02',
    title: 'Integrated Brand Campaigns',
    summary:
      'Cross-channel launch moments uniting earned media, brand films, and experiential storytelling.',
  },
  {
    index: '03',
    title: 'Corporate & Crisis Counsel',
    summary:
      'Rapid-response issue management and stakeholder trust frameworks built for high-stakes inflection points.',
  },
  {
    index: '04',
    title: 'Digital, Social & Creator PR',
    summary:
      'Culture-led digital campaigns and creator partnerships engineered for organic shareability.',
  },
]

export const caseStudyFilters = [
  'All',
  'Press & Editorial',
  'Brand Launch',
  'Creator PR',
  'D2C & Retail',
]

export const caseStudies = [
  {
    id: 'aurelia-press',
    client: 'Aurelia Capital',
    sector: 'Press & Editorial',
    title: 'Annual Brand Book & Global Press Rollout',
    story:
      'Placed founder essays and print-led brand storytelling across leading business publications.',
    metric: '45 Tier-1 Features',
    image: campaignPressImg,
    alt: 'Minimalist overhead editorial flat-lay of forest-green hardcover brand books, cream proofs, and a brass pen on travertine stone',
  },
  {
    id: 'solenne-launch',
    client: 'Solenne Maison',
    sector: 'Brand Launch',
    title: 'Architectural Pop-Up & Cultural Launch',
    story:
      'Designed an invitation-only exhibition and earned media preview for editors and collectors.',
    metric: '18M+ Earned Reach',
    image: campaignLaunchImg,
    alt: 'Minimalist luxury brand launch gallery with matte cream plaster arches, deep forest-green columns, and travertine plinths',
  },
  {
    id: 'vela-creator',
    client: 'Vela Studio',
    sector: 'Creator PR',
    title: 'Creator Film Series & Social Newsroom',
    story:
      'Produced a documentary-style founder and creator campaign built for organic cultural reach.',
    metric: '3.2x Inbound Pipeline',
    image: campaignCreatorImg,
    alt: 'Minimalist PR production studio with cinema camera, soft key light, and deep forest-green backdrop drape',
  },
  {
    id: 'botanica-d2c',
    client: 'Solenne Botanicals',
    sector: 'D2C & Retail',
    title: 'Skincare Packaging & National Launch Campaign',
    story:
      'Paired tactile print gifting with beauty editor briefings ahead of flagship retail rollout.',
    metric: '+340% Share of Voice',
    image: caseD2cImg,
    alt: 'Sculptural frosted amber and deep green glass skincare bottle on moss stone beside a botanical leaf',
  },
]

export const methodologyPillars = [
  {
    step: '01',
    title: 'Listen & Map',
    description:
      'Audit cultural whitespace and media sentiment before writing a single headline.',
  },
  {
    step: '02',
    title: 'Shape the Narrative',
    description:
      'One integrated story translated fluently across press, creators, and consumers.',
  },
  {
    step: '03',
    title: 'Amplify With Proof',
    description:
      'Every campaign tracked against share of voice and tangible commercial demand.',
  },
]

export const impactMetrics = [
  { target: 42, suffix: 'B+', value: '42B+', label: 'Earned Impressions Across Global Press' },
  { target: 140, suffix: '+', value: '140+', label: 'Integrated PR & Brand Launches' },
  { target: 94, suffix: '%', value: '94%', label: 'Multi-Year Client Retention' },
]

export const pressLedger = [
  {
    year: '2026',
    publication: 'Fast Company',
    headline: 'How category leaders turn earned trust into product velocity',
    sector: 'Enterprise Tech',
  },
  {
    year: '2026',
    publication: 'Wallpaper*',
    headline: 'Inside Solenne Maison’s quiet architectural launch week',
    sector: 'Consumer & Luxury',
  },
  {
    year: '2025',
    publication: 'The Economic Times',
    headline: 'Kestrel Pay’s Series C playbook reshapes B2B fintech narrative',
    sector: 'Fintech',
  },
  {
    year: '2025',
    publication: 'Monocle',
    headline: 'Why modern PR studios act more like cultural editorial rooms',
    sector: 'Agency Feature',
  },
]

export const clientTestimonials = [
  {
    index: '01',
    quote:
      'Veridian didn’t just pitch our funding round—they rebuilt how enterprise buyers and business editors understood our entire category.',
    author: 'Rohan Mehta',
    role: 'Co-Founder & CEO, Kestrel Pay',
  },
  {
    index: '02',
    quote:
      'Every print proof, creator briefing, and launch moment felt unmistakably cohesive. Our organic demand tripled within sixty days.',
    author: 'Ananya Verma',
    role: 'VP Brand & Marketing, Solenne Botanicals',
  },
  {
    index: '03',
    quote:
      'Calm under pressure and sharp on strategy. They bridge corporate PR rigor with modern digital storytelling better than anyone we’ve worked with.',
    author: 'Elena Lindqvist',
    role: 'Chief Communications Officer, NordGrid Energy',
  },
]

export const sectorShowcaseImages = [
  {
    sector: 'Fintech',
    image: caseFintechImg,
    alt: 'Translucent emerald glass cards and matte slate cubes on warm travertine stone',
  },
  {
    sector: 'Clean Energy',
    image: caseClimateImg,
    alt: 'Aerial view of solar panel arrays and wind turbines over green coastal islands',
  },
  {
    sector: 'Enterprise AI',
    image: caseTechImg,
    alt: 'Brushed aluminum ribbons catching soft mint and emerald light in a dark studio',
  },
  {
    sector: 'Editorial Print',
    image: campaignPressImg,
    alt: 'Forest-green hardcover brand books and cream paper proofs on travertine stone',
  },
]

export const studioLocations = [
  {
    city: 'Mumbai',
    zone: 'IST · UTC+5:30',
    focus: 'National Business Press, Capital Markets & Consumer Launches',
  },
  {
    city: 'Bengaluru',
    zone: 'IST · UTC+5:30',
    focus: 'Enterprise AI, SaaS Narratives & Founder Positioning',
  },
  {
    city: 'London',
    zone: 'GMT · UTC+0',
    focus: 'Global Editorial Desk, Cross-Border PR & Cultural Partnerships',
  },
]

export const engagementFaqs = [
  {
    question: 'Do you work on ongoing retainers or single launch campaigns?',
    answer:
      'Both. Most partners begin with a focused 90-day market launch or narrative reset, then transition into an integrated PR and brand marketing retainer as momentum scales.',
  },
  {
    question: 'How do PR and brand marketing work together in practice?',
    answer:
      'Instead of splitting press, founder thought leadership, and digital campaigns across separate silos, one senior editorial desk shapes the core story and adapts it seamlessly across media, creators, and brand films.',
  },
  {
    question: 'How quickly can a new campaign go live after onboarding?',
    answer:
      'Narrative mapping and media audit take two weeks. First press briefings, brand assets, and creator outreach typically launch within three to four weeks of kickoff.',
  },
  {
    question: 'How do you measure PR and earned campaign impact?',
    answer:
      'We report against tier-one share of voice, key-message pull-through, organic search lift, and inbound commercial pipeline rather than vanity impression totals.',
  },
]


