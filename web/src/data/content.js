export const AUDIENCE_KEYS = ['student', 'college', 'brand', 'community'];

export const AUDIENCES = {
  student: {
    key: 'student',
    index: '01',
    shortLabel: 'Students & Pros',
    tabLabel: 'Students & Young Pros',
    pill: 'For Students & Young Professionals',
    accentVar: 'amber',
    accentHex: 0xff8a2b,
    heroTitleBefore: 'Where shy voices turn into ',
    heroTitleAccent: 'national stages.',
    heroSubtitle:
      'Practice impromptu speaking in our free 30s Speaker Booth, join weekly Connect Circles, and graduate to live corporate sprints and STRAT-X national finals.',
    primaryCta: 'Try the 30s Speaker Booth',
    primaryMode: 'booth',
    secondaryCta: 'Explore Flagships',
    secondaryHref: '#programs',
    metrics: [
      ['Campus Chapters', '45+'],
      ['Active Speakers', '5,000+'],
      ['City Hubs', '12+'],
      ['Speaker Booth', 'Free']
    ],
    cardTitle: 'Lose stage fear. Gain proof of execution.',
    cardDesc:
      'Move beyond passive webinars. Practice impromptu JAMs, turncoat debates, and mock press drills inside supportive weekly cohorts—then graduate to live market audits and national strategy finals.',
    checklist: [
      'Free 30-Second Speaker Booth with instant pace & filler diagnostics',
      'Weekly fluency batches & peer-led Connect Circles across cities',
      'Verified live projects, STRAT-X certificates & mentor feedback',
      'Portfolio-ready case work that stands out in placement interviews'
    ],
    bento: [
      { k: 'Avg. WPM Goal', v: '135–155', s: 'Measured live in-browser', tone: 'accent' },
      { k: 'Practice Format', v: 'JAM · Debate', s: 'Turncoat, Mock Press & Storytelling', tone: 'neutral' }
    ],
    trackTitle: 'Student Spotlight Track',
    trackSteps: ['1. Speaker Booth', '→', '2. Connect Circle', '→', '3. STRAT-X Finals'],
    cardPrimaryCta: 'Practice Now (Free)',
    cardPrimaryHref: '#speaker-booth',
    cardSecondaryCta: 'Join a Weekly Batch'
  },
  college: {
    key: 'college',
    index: '02',
    shortLabel: 'Colleges & Institutions',
    tabLabel: 'Colleges & Institutions',
    pill: 'For Colleges & Educational Institutions',
    accentVar: 'mint',
    accentHex: 0x2ce5a7,
    heroTitleBefore: 'Turn every campus into a ',
    heroTitleAccent: 'leadership arena.',
    heroSubtitle:
      'Launch an official InteractUp Campus Chapter or bring a multi-day University Immersion Program to New Delhi—measurable confidence, live audits, and placement readiness.',
    primaryCta: 'Launch a Campus Chapter',
    primaryMode: 'college',
    secondaryCta: 'See Immersion Hub',
    secondaryHref: '#network',
    metrics: [
      ['Partner Campuses', '45+'],
      ['Immersion Hub', 'New Delhi'],
      ['Disciplines', 'MBA·Engg·Law'],
      ['Evaluation', 'Scorecard']
    ],
    cardTitle: 'Turn campus clubs into placement-ready powerhouses.',
    cardDesc:
      'Launch an official InteractUp Campus Chapter or bring a multi-day University Immersion Program to New Delhi—combining experiential pedagogy, market sprints, mind games, and behavioral evaluation.',
    checklist: [
      'Turnkey 45+ campus chapter playbook with trained student leads',
      'New Delhi University Immersion: industry visits, simulations & demo days',
      'Measurable cohort communication & confidence baseline scorecards',
      'Cross-discipline cohorts across MBA, engineering, law & liberal arts'
    ],
    bento: [
      { k: 'Partner Network', v: '45+ Campuses', s: 'Pan-India universities & colleges', tone: 'mint' },
      { k: 'Flagship Hub', v: 'New Delhi', s: 'Experiential immersion cohorts', tone: 'neutral' }
    ],
    trackTitle: 'Institutional Outcomes',
    trackSteps: ['Higher Placement Readiness', '·', 'National Visibility', '·', 'Faculty Co-Hosting'],
    cardPrimaryCta: 'Launch a Campus Chapter',
    cardPrimaryModal: 'college',
    cardSecondaryCta: 'See Immersion Edition',
    cardSecondaryHref: '#programs'
  },
  brand: {
    key: 'brand',
    index: '03',
    shortLabel: 'Companies & Brands',
    tabLabel: 'Companies & Brands',
    pill: 'For Companies, Brands & Partners',
    accentVar: 'coral',
    accentHex: 0xff4d5a,
    heroTitleBefore: 'Co-create challenges with India’s ',
    heroTitleAccent: 'boldest minds.',
    heroSubtitle:
      'Swap static campus posters for STRAT-X live case briefs, Gen-Z field audits across 45+ campuses, and Nexus hackathon sprints judged by your leadership.',
    primaryCta: 'Partner on a Challenge',
    primaryMode: 'brand',
    secondaryCta: 'Inspect National Reach',
    secondaryHref: '#network',
    metrics: [
      ['Campus Reach', '45+'],
      ['City Pulse Hubs', '12+'],
      ['Execution Model', 'Live Briefs'],
      ['Talent Signal', 'Pre-Vetted']
    ],
    cardTitle: 'Tap authentic Gen-Z insight & battle-tested talent.',
    cardDesc:
      'Skip stale campus banners. Co-design real-world case briefs inside STRAT-X, sponsor Nexus build sprints, run field audits across 45+ campuses, and meet articulate builders who already know how to execute.',
    checklist: [
      'Co-branded national challenges (STRAT-X & Nexus Hackathon tracks)',
      'Rapid campus market research & Gen-Z behavioral field audits',
      'Direct access to pre-vetted speakers, strategists & student leads',
      'High-trust CSR / youth skill-building impact under an active NGO'
    ],
    bento: [
      { k: 'Execution Model', v: 'Live Briefs', s: 'Real sprints, zero fluff decks', tone: 'coral' },
      { k: 'Engagement', v: '12+ Hubs', s: 'Metro & Tier-2 youth pulse', tone: 'neutral' }
    ],
    trackTitle: 'Partnership Formats',
    trackSteps: ['Case Sponsor', '·', 'Campus Audit', '·', 'Hiring Jury'],
    cardPrimaryCta: 'Partner on a Challenge',
    cardPrimaryModal: 'brand',
    cardSecondaryCta: 'Explore Reach Map',
    cardSecondaryHref: '#network'
  },
  community: {
    key: 'community',
    index: '04',
    shortLabel: 'Communities & Founders',
    tabLabel: 'Communities & Founders',
    pill: 'For Communities, Participants & Founders',
    accentVar: 'ivory',
    accentHex: 0xffd180,
    heroTitleBefore: 'Build your circle. Test your ',
    heroTitleAccent: 'boldest pitch.',
    heroSubtitle:
      'Low-ego Connect Circles, weekend mixers, mock pitch roasts, and pan-India hackathon stages where students, creators, and aspiring founders grow together.',
    primaryCta: 'Host or Join a Circle',
    primaryMode: 'community',
    secondaryCta: 'See Member Journey',
    secondaryHref: '#journey',
    metrics: [
      ['City Hubs', '12+'],
      ['Circle Format', 'Hybrid'],
      ['Flagships', 'STRAT-X·Nexus'],
      ['Community Vibe', 'Low-Ego']
    ],
    cardTitle: 'Build your circle. Test your boldest pitch.',
    cardDesc:
      'Connect Circles bring together curious builders, storytellers, and aspiring founders for low-ego feedback, weekend wellness mixers, mock pitch roasts, and Founder’s Office collaboration sprints.',
    checklist: [
      'Curated online & offline Connect Circles in Bengaluru, Delhi NCR, Mumbai & more',
      'Safe, structured pitch testing before investor or hackathon demo days',
      'Cross-city event collaborations & open speaker swaps',
      'Pathways into core committee, strategy & content-builder roles'
    ],
    bento: [
      { k: 'Core Spirit', v: 'Low-Ego', s: 'Candid peer growth circles', tone: 'ivory' },
      { k: 'Demo Days', v: 'STRAT-X · Nexus', s: 'Idea → Prototype → Stage', tone: 'neutral' }
    ],
    trackTitle: 'Ideal For',
    trackSteps: ['First-Time Founders', '·', 'Club Leads', '·', 'Creators'],
    cardPrimaryCta: 'Host or Join a Circle',
    cardPrimaryModal: 'community',
    cardSecondaryCta: 'See Member Roadmap',
    cardSecondaryHref: '#journey'
  }
};

export const PROMPTS = [
  '“Convince a room of college founders why listening beats pitching in the first 30 seconds.”',
  '“Should colleges grade communication skills alongside coding and calculus? Take a bold stand.”',
  '“Pitch an idea that fixes campus employability with under ₹10,000 in starting capital.”',
  '“Explain your favorite technology to your grandparents without using a single buzzword.”',
  '“You just walked onto a national stage after forgetting your opening line. Recover strong.”'
];

export const SAMPLES = [
  'So um basically, when you walk into a room of builders, like, most people just rush to talk about their app. Actually, I think if you pause and ask one sharp question first, you immediately earn trust. You know, great leaders do not fill every silence with words — they listen for the real problem, reframe it clearly, and then pitch a solution that truly sticks. Pause, breathe, and own your stage.',
  'Every student has an idea worth hearing, yet too many of us stay quiet because we fear stumbling over one sentence. InteractUp changes that in thirty seconds at a time. When you practice speaking weekly with honest peers, your voice steadies, filler words vanish, and confidence becomes muscle memory. Stop waiting for the perfect script — take the mic today and build your clarity live.'
];

export const PROGRAMS = [
  {
    id: 'strat-x',
    category: 'competition',
    pill: 'Flagship Strategy Arena',
    tone: 'amber',
    meta: 'NATIONAL · UNSTOP',
    title: 'STRAT-X: Idea to National Execution',
    desc: 'InteractUp’s marquee case competition challenging teams to move beyond slide decks—research real structural problems like youth employability, build low-capital solutions, pitch to a jury, and execute hands-on sprints.',
    tags: 'Live Sprints · Jury Defense · National Honours',
    cta: 'Sponsor / Compete',
    role: 'brand',
    wide: true
  },
  {
    id: 'immersion',
    category: 'immersion',
    pill: 'Institutional Flagship',
    tone: 'mint',
    meta: 'NEW DELHI NCR',
    title: 'University Immersion Program',
    desc: 'Multi-day experiential cohorts featuring live market challenges, mock press simulations, mind games, cultural immersion, and founder demo days.',
    tags: 'MBA · Engg · Law · Arts',
    cta: 'Bring Cohort',
    role: 'college',
    wide: false
  },
  {
    id: 'circles',
    category: 'community',
    pill: 'City Mixers',
    tone: 'ivory',
    meta: 'ONLINE + OFFLINE',
    title: 'Connect Circles',
    desc: 'Curated, low-ego peer groups across Bengaluru, Delhi NCR, Mumbai, and Pune for candid feedback, networking, wellness check-ins, and bold ideas.',
    tags: 'Small Cohorts · Peer Led',
    cta: 'Find a Circle',
    role: 'community',
    wide: false
  },
  {
    id: 'fluency',
    category: 'speaking',
    pill: 'Free Weekly Cohort',
    tone: 'amber',
    meta: 'BEGINNER FRIENDLY',
    title: 'Fluency & Turncoat Labs',
    desc: 'Structured impromptu JAMs, switch-side turncoat debates, storytelling sprints, and stage confidence tracking that banish mic anxiety week by week.',
    tags: 'Weekly · Live Feedback',
    cta: 'Reserve Seat',
    role: 'student',
    wide: false
  },
  {
    id: 'nexus',
    category: 'competition',
    pill: 'Tech & Design Sprint',
    tone: 'coral',
    meta: 'PAN-INDIA BUILDERS',
    title: 'InteractUp Nexus National Hackathon',
    desc: 'Where design, engineering, and storytelling collide. Multi-round digital product challenges turning real youth community problems into live, deployed web experiences and prototypes.',
    tags: 'Build · Deploy · Demo Live',
    cta: 'Build With Us',
    role: 'community',
    wide: true
  }
];

export const HUBS = [
  {
    id: 'delhi',
    name: 'New Delhi NCR',
    short: 'Delhi NCR',
    x: 196,
    y: 144,
    flagship: true,
    badge: 'Flagship Immersion Hub',
    chapters: '12+',
    circles: '8 Active',
    format: 'Immersion · STRAT-X',
    desc: 'Home to InteractUp’s University Immersion Programs, mock press arenas, live market sprints, and national jury finales.'
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    short: 'Bengaluru',
    x: 186,
    y: 384,
    flagship: true,
    badge: 'Connect Circles Hub',
    chapters: '9+',
    circles: '10 Active',
    format: 'Circles · Nexus Tech',
    desc: 'Thriving peer-to-peer founder & student mixers, weekend speaking labs, and design-tech product sprints.'
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    short: 'Mumbai',
    x: 116,
    y: 286,
    flagship: false,
    badge: 'Corporate & Pitch Hub',
    chapters: '7+',
    circles: '5 Active',
    format: 'Live Projects · Debates',
    desc: 'High-energy case sprints, brand audit collaborations, and turncoat debate nights across premier colleges.'
  },
  {
    id: 'pune',
    name: 'Pune',
    short: 'Pune',
    x: 132,
    y: 312,
    flagship: false,
    badge: 'Student Chapter Hub',
    chapters: '6+',
    circles: '4 Active',
    format: 'Fluency Labs · JAMs',
    desc: 'Strong student-led speaking chapters connecting engineering, management, and liberal arts cohorts.'
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    short: 'Hyderabad',
    x: 218,
    y: 334,
    flagship: false,
    badge: 'Builder Hub',
    chapters: '5+',
    circles: '4 Active',
    format: 'Hackathons · Circles',
    desc: 'Growing community of tech builders, student debaters, and campus ambassadors collaborating across institutes.'
  },
  {
    id: 'nagpur',
    name: 'Nagpur',
    short: 'Nagpur',
    x: 198,
    y: 286,
    flagship: false,
    badge: 'Central India Hub',
    chapters: '4+',
    circles: '3 Active',
    format: 'Speaking · Audits',
    desc: 'Active regional connector bridging central India campuses into national InteractUp competitions.'
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    short: 'Kolkata',
    x: 326,
    y: 224,
    flagship: false,
    badge: 'East Debate Hub',
    chapters: '4+',
    circles: '3 Active',
    format: 'Mock Press · Debates',
    desc: 'Deep culture of parliamentary debating, literary storytelling, and cross-campus extempore forums.'
  }
];

export const JOURNEY_STEPS = [
  {
    num: '01',
    title: 'Step into the 30s Booth',
    desc: 'Zero pressure, zero cost. Speak for thirty seconds, see your exact pace and filler words, and leave with one actionable fix.'
  },
  {
    num: '02',
    title: 'Find Your Connect Circle',
    desc: 'Join a low-ego weekly speaking or mixer cohort in your city or online—JAMs, turncoat debates, storytelling, and real friendships.'
  },
  {
    num: '03',
    title: 'Ship Real-World Execution',
    desc: 'Enter STRAT-X, Nexus Hackathon, or campus field audits to solve live brand and community challenges under real mentor scrutiny.'
  },
  {
    num: '04',
    title: 'Lead a Campus Chapter',
    desc: 'Step up as a chapter lead, immersion coordinator, or mentor—passing the mic to the next cohort of students across India.'
  }
];
