// 100% Authentic InteractUp Data sourced directly from https://interactup.in/

export const IU_LINKS = {
  website: 'https://interactup.in/',
  whatsappGroup: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappDirect: 'https://wa.me/918383848516',
  whatsappVolunteer:
    'https://wa.me/918383848516?text=I%20want%20to%20volunteer%20for%20the%20NGO%2C%20please%20let%20me%20know%20if%20there%20is%20any%20space%20and%20also%20let%20me%20know%20Round%201%20of%20selection%20process.',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  email: 'mailto:megha@interactup.in',
  emailText: 'megha@interactup.in',
  phone: '+91 83838 48516'
};

export const AUDIENCE_KEYS = ['student', 'college', 'brand', 'community'];

export const AUDIENCES = {
  student: {
    key: 'student',
    index: '01',
    shortLabel: 'Students',
    tabLabel: 'Students (All Streams)',
    pill: '100% Free • Engineering · Medical · Law · Mgmt · Arts',
    accentVar: 'amber',
    accentHex: 0xff8a2b,
    heroSub:
      'A 100% free global public speaking & leadership community across 6,000+ members and 45+ campuses—conquer stage fear, solve real case leagues, and execute live industry projects.',
    primaryCta: 'Enter 30s Speaker Booth',
    primaryMode: 'booth',
    secondaryCta: 'Find Your Circle Quiz',
    secondaryHref: '#circle-quiz',
    cardTitle: 'Leadership, Careers & Real Execution',
    cardDesc:
      'Move past passive webinars. Join weekly Fluency Batches (capped at 4 people per batch with Mrs. Shweta Shukla), solve 400+ business casing outlines, and earn verified IU-CERT credentials.',
    checklist: [
      'Free 30-Second Speaker Booth with live WPM, fluency & filler-word X-ray',
      'Weekly Fluency & Turncoat debate batches — zero fees, zero gatekeeping',
      '400+ business casing outlines solved & 300+ students beat stage anxiety',
      'Live projects, internships, freelancing pathways & LinkedIn branding'
    ],
    bento: [
      { k: 'Community', v: '6,000+', s: 'Active members pan-India', tone: 'accent' },
      { k: 'Fluency Cap', v: '4 / Batch', s: 'Intensive diagnostics', tone: 'neutral' }
    ],
    trackTitle: 'Your Free Growth Track',
    trackSteps: ['Speaker Booth', '→', 'Connect Circle', '→', '3D Streak Arena'],
    cardPrimaryCta: 'Launch Speaker Booth',
    cardPrimaryHref: '#speaker-booth',
    cardSecondaryCta: 'Join Official WhatsApp',
    cardSecondaryExternal: IU_LINKS.whatsappGroup
  },
  college: {
    key: 'college',
    index: '02',
    shortLabel: 'Colleges',
    tabLabel: 'Colleges & Universities',
    pill: '45+ Campus Chapters • Official Institutional Partnerships',
    accentVar: 'mint',
    accentHex: 0x18e0b4,
    heroSub:
      'Launch an official InteractUp College Chapter—unlock structured competitions, student-support R&D, campus live projects, curated internships, New Delhi Immersion & global delegations.',
    primaryCta: 'Open a College Collab',
    primaryMode: 'college',
    secondaryCta: 'See 7 Chapter Benefits',
    secondaryHref: '#college-benefits',
    cardTitle: 'Launch an Official InteractUp College Chapter',
    cardDesc:
      'Partner with our National Core Committees to bring measurable campus visibility, experiential New Delhi Immersion Programs, and international delegation seats straight to your students.',
    checklist: [
      'Campus Competitions: soft skills, debates, leadership across every stream',
      'R&D Integration: co-deploy tested student-support & fluency workflows',
      'Campus Live Projects & Curated Internships aligned to term schedules',
      'New Delhi University Immersion + InteractUp International delegations'
    ],
    bento: [
      { k: 'Partner Network', v: '45+ Campuses', s: 'Across India & Tier-2/3 hubs', tone: 'mint' },
      { k: 'Immersion Flagship', v: 'New Delhi', s: 'Pedagogy · Sprints · Mind Games', tone: 'neutral' }
    ],
    trackTitle: 'Institutional Impact',
    trackSteps: ['Competitions', '·', 'Live Audits', '·', 'Global Delegations'],
    cardPrimaryCta: 'Request Chapter Details',
    cardPrimaryModal: 'college',
    cardSecondaryCta: 'Email megha@interactup.in',
    cardSecondaryExternal: IU_LINKS.email
  },
  brand: {
    key: 'brand',
    index: '03',
    shortLabel: 'Brands & Audits',
    tabLabel: 'Companies, Brands & Audits',
    pill: 'Pan-India Execution • 45+ Cities Multidisciplinary Cohorts',
    accentVar: 'coral',
    accentHex: 0xff4d5a,
    heroSub:
      'Deploy vetted multidisciplinary cohorts across 45+ Indian cities for Mystery Audits, Fixed Asset Audits, Stock Audits, Youth Research, Campus Activations & branded competitions.',
    primaryCta: 'Collaborate on a Live Project',
    primaryMode: 'brand',
    secondaryCta: 'Explore Audit Tracks',
    secondaryHref: '#live-projects',
    cardTitle: 'Pan-India Field Audits & Branded Competitions',
    cardDesc:
      'Skip generic campus ads. Our National Core Committees execute on-ground store audits, primary youth surveys, product launches, and flagship case competitions like STRAT-X.',
    checklist: [
      'Mystery Audits: branch service-quality checks & CX compliance reports',
      'Fixed Asset & Stock Audits: physical verification & tagging across cities',
      'Pan-India Youth Research & primary field surveys in Metro + Tier-2/3 hubs',
      'Custom corporate case leagues, campus launches & hiring juries'
    ],
    bento: [
      { k: 'Field Reach', v: '45+ Cities', s: 'Delhi, Mumbai, BLR, Pune, Kolkata+', tone: 'coral' },
      { k: 'Execution', v: '6 Tracks', s: 'Audits, Research & Branded Leagues', tone: 'neutral' }
    ],
    trackTitle: 'Partnership Flow',
    trackSteps: ['Brief Scope', '·', 'Pan-India Cohort', '·', 'Audited Report'],
    cardPrimaryCta: 'Book Brand / Audit Call',
    cardPrimaryModal: 'brand',
    cardSecondaryCta: 'Chat on WhatsApp',
    cardSecondaryExternal: IU_LINKS.whatsappDirect
  },
  community: {
    key: 'community',
    index: '04',
    shortLabel: 'Professionals & Founders',
    tabLabel: 'Working Pros & Founders',
    pill: 'Domain Circles • Startup Lab • Global Meets',
    accentVar: 'ivory',
    accentHex: 0xf4c46b,
    heroSub:
      'Connect across Engineering, Medical, Law, Management, and Finance—pitch MVPs inside the Start-Up Group, co-create in Blueprint Syndicate, and beat isolation inside Connect Circles.',
    primaryCta: 'Explore Startup Launchpad',
    primaryMode: 'community',
    secondaryCta: 'See 13 Ecosystems',
    secondaryHref: '#ecosystems',
    cardTitle: 'Domain Circles, Co-Founders & Authentic Growth',
    cardDesc:
      'Zero transactional card-swapping—just real peer ownership. From weekend Connect Circles in Bengaluru & Delhi NCR to funding expos, MVP testing, and invite-only Mind Nutrients teaching AI & valuations.',
    checklist: [
      'InteractUp Professionals: cross-industry meetups, referrals & transitions',
      'Start-Up Group & Blueprint Syndicate: co-founder match, MVP & pitch testing',
      'Mind Nutrients (6–7/batch): teach & master AI tools, valuations & strategy',
      'Connect Circle & InteractUp International monthly cross-border summits'
    ],
    bento: [
      { k: 'Ecosystems', v: '13+ Hubs', s: 'All under one free roof', tone: 'ivory' },
      { k: 'Culture', v: 'Low-Ego', s: 'Peer ownership & real friends', tone: 'neutral' }
    ],
    trackTitle: 'Founder & Pro Pathways',
    trackSteps: ['Blueprint Lab', '·', 'Start-Up Group', '·', 'Global Meets'],
    cardPrimaryCta: 'Join Builder Ecosystem',
    cardPrimaryModal: 'community',
    cardSecondaryCta: 'Volunteer for NCC',
    cardSecondaryExternal: IU_LINKS.whatsappVolunteer
  }
};

export const ECOSYSTEMS = [
  { id: 'core', cat: 'soft', tag: 'Mock Interviews & Contests', title: 'Core Student Community', desc: 'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.' },
  { id: 'fluency', cat: 'soft', tag: 'Soft & Interpersonal Skills', title: 'Fluency & Weekend Sessions', desc: 'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.' },
  { id: 'theatre', cat: 'soft', tag: 'Stage Acting & Expression', title: 'Theatre Group', desc: 'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.' },
  { id: 'inspire', cat: 'soft', tag: 'Leaders & Founders', title: 'InspireTalk (Leadership)', desc: 'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.' },
  { id: 'pros', cat: 'hard', tag: 'Networking & Career Moves', title: 'InteractUp Professionals', desc: 'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.' },
  { id: 'mind', cat: 'hard', tag: 'Valuations, AI & Strategy', title: 'Mind Nutrients', desc: 'Invite-only peer batches (6–7 builders) teaching hard skills: financial valuations, latest AI updates, AI tools & strategy in 10-minute sprints.' },
  { id: 'linkedin', cat: 'hard', tag: 'Profile & Audience Growth', title: 'LinkedIn Personal Branding', desc: 'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.' },
  { id: 'live', cat: 'exec', tag: 'Audits, Research & Corporate', title: 'Live Projects', desc: 'Multi-city industry assignments: mystery audits, fixed asset audits, stock audits, market research & direct corporate collaborations.' },
  { id: 'blueprint', cat: 'exec', tag: 'Build & Test New Ideas', title: 'Blueprint Syndicate', desc: 'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.' },
  { id: 'startup', cat: 'exec', tag: 'Funding Expos & Summits', title: 'Start-Up Group', desc: 'Founder ecosystem connecting early-stage startups with funding expos, venture pathways, pitch arenas, and co-founder matching.' },
  { id: 'circle', cat: 'well', tag: 'Friendships & Wellbeing', title: 'Connect Circle', desc: 'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.' },
  { id: 'social', cat: 'well', tag: 'Schools & Community Care', title: 'InteractUp Social', desc: 'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.' },
  { id: 'intl', cat: 'well', tag: 'Global Delegates & Summits', title: 'InteractUp International', desc: 'Monthly international youth conferences uniting delegates across countries for global dialogue, summits & cross-border exchanges.' }
];

export const LIVE_PROJECTS = [
  { id: 'mystery', badge: 'Past Live Project • Pan-India', title: 'Mystery Audit', desc: 'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across 45+ cities.', cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'] },
  { id: 'asset', badge: 'Past Live Project • Pan-India', title: 'Fixed Asset Audit', desc: 'Physical asset verification, barcode tagging, condition logs, and multi-site location reconciliation delivered by disciplined student cohorts.', cities: ['Delhi NCR', 'Mumbai', 'Hyderabad', 'Chennai', 'Jaipur', 'Tier-2/3 Hubs'] },
  { id: 'stock', badge: 'Past Live Project • Pan-India', title: 'Stock Audit', desc: 'Warehouse and retail physical inventory verification with exception summaries and structured corporate compliance handoffs.', cities: ['Mumbai', 'Bengaluru', 'Pune', 'Ahmedabad', 'Nagpur', 'Tier-2/3 Hubs'] },
  { id: 'research', badge: 'Pan-India Track', title: 'Market & Youth Research', desc: 'Primary field surveys, retail checks, Gen-Z sentiment interviews, and actionable consumer insights grounded in real campuses.', cities: ['45+ Campuses', 'Metro', 'Tier-2', 'Tier-3', 'Online Cohorts'] },
  { id: 'activation', badge: 'Pan-India Track', title: 'Campus Activation & Awareness', desc: 'High-trust 45+ campus outreach, product sampling launches, student awareness drives, and peer ambassador campaigns.', cities: ['Delhi NCR', 'Bengaluru', 'Pune', 'Mumbai', 'Kolkata', '45+ Campuses'] },
  { id: 'corp', badge: 'Pan-India Track', title: 'Corporate Collaborations & Leagues', desc: 'End-to-end flagship competitions like STRAT-X, case leagues, Nexus hackathons, and managed corporate jury sprints.', cities: ['Unstop National', 'New Delhi HQ', 'Virtual Global', 'Partner Campuses'] }
];

export const COLLEGE_BENEFITS = [
  { n: '01', k: 'Skill & Leadership', t: 'Campus Competitions', d: 'Structured soft-skill, debate, and leadership competitions for students across every academic discipline.' },
  { n: '02', k: 'Campus R&D', t: 'R&D Integration', d: 'Co-deploy tested student-support workflows and speaking diagnostics directly into your campus programs.' },
  { n: '03', k: 'Campus Impact', t: 'Campus Live Projects', d: 'Real industry live projects brought to campus for measurable student impact and elevated institutional visibility.' },
  { n: '04', k: 'Career Pathways', t: 'Campus Internships', d: 'Curated internships aligned to academic schedules across Engineering, Medical, Law, Mgmt, Commerce & Arts.' },
  { n: '05', k: 'Global Delegates', t: 'International Delegations', d: 'Exclusive seats inside InteractUp International monthly global youth summits and cross-border exchanges.' },
  { n: '06', k: 'Flagship Immersions', t: 'New Delhi Immersion Edition', d: 'Multi-day institutional experiential learning: pedagogy, market sprints, mind games & cultural immersion.' },
  { n: '07', k: 'Official Chapters', t: 'Evolving National Benefits', d: 'Continuous new initiatives, founder grants, and summit privileges unlocked exclusively for official partner colleges.' }
];

export const PROMPTS = [
  '“Convince a room of college founders why listening beats pitching in the first 30 seconds.”',
  '“Should colleges grade communication skills alongside coding and calculus? Take a bold stand.”',
  '“Pitch an idea that fixes campus employability with under ₹10,000 in starting capital.”',
  '“Explain your favorite technology to your grandparents without using a single buzzword.”',
  '“You just walked onto a national stage after forgetting your opening line. Recover strong.”'
];

export const SAMPLES = [
  'So um basically, when you walk into a room of builders, like, most people just rush to talk about their app. Actually, I think if you pause and ask one sharp question first, you immediately earn trust. You know, great leaders do not fill every silence with words — they listen for the real problem, reframe it clearly, and then pitch a solution that truly sticks. Pause, breathe, and own your stage.',
  'You do not have to be great to start, you just have to start to be great. Inside InteractUp, every quiet student becomes a confident voice thirty seconds at a time. When you practice speaking weekly with supportive peers in Connect Circles, filler words drop, pacing steadies, and stage fear disappears. Take the mic today and build your presence live.'
];

export const QUIZ_QUESTIONS = [
  {
    q: '1. What is your current profile?',
    options: [
      { label: 'Undergraduate Student (All Streams)', tag: 'student' },
      { label: 'Postgraduate / Specialized Degree', tag: 'pg' },
      { label: 'Early-Stage Founder / Builder', tag: 'founder' },
      { label: 'Working Professional', tag: 'pro' },
      { label: 'Creative Writer, Actor or Artist', tag: 'creative' }
    ]
  },
  {
    q: '2. What is your #1 priority right now?',
    options: [
      { label: 'Impromptu Speaking, Stage Fear & Fluency', tag: 'speaking' },
      { label: 'Personal Branding & LinkedIn Growth', tag: 'branding' },
      { label: 'Mental Wellness, Support & True Friends', tag: 'wellness' },
      { label: 'Casework, AI Tools & Strategy Skills', tag: 'strategy' },
      { label: 'Pitching Startups & Funding Pathways', tag: 'startup' }
    ]
  },
  {
    q: '3. How consistent can you be weekly?',
    options: [
      { label: 'Active weekly meetings & sprints', tag: 'high' },
      { label: 'Bi-weekly workshops & live audits', tag: 'med' },
      { label: 'Casual weekend debates & open circles', tag: 'low' }
    ]
  }
];

export const QUIZ_MATCHES = {
  speaking: ['Fluency & Weekend Sessions', 'Core Student Community', 'Theatre Group'],
  branding: ['LinkedIn Personal Branding', 'InteractUp Professionals', 'InspireTalk (Leadership)'],
  wellness: ['Connect Circle', 'InteractUp Social', 'InteractUp International'],
  strategy: ['Mind Nutrients', 'Live Projects', 'Blueprint Syndicate'],
  startup: ['Start-Up Group', 'Blueprint Syndicate', 'InspireTalk (Leadership)']
};

export const LINKEDIN_ACCOMPLISHMENTS = [
  'Completed weekly Fluency Debate Session',
  'Unlocked verified Streak Rewards Certificate (IU-CERT)',
  'Solved a corporate case study outlining challenge',
  'Shared a real wellness milestone in Connect Circle',
  'Pitched a co-created startup MVP at Start-Up Group'
];

export const ANNOUNCEMENTS = [
  { tag: 'Active Slots · Open', title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots", body: 'Mrs. Shweta Shukla has opened 2 remaining seats for intensive impromptu speaking & operations coaching. Strictly capped at 4 learners per batch for max diagnostics.', cta: 'Claim Slot via WhatsApp', href: IU_LINKS.whatsappDirect },
  { tag: 'City Chapter · Bengaluru', title: 'Connect Circle: Bangalore Offline Mixer', body: 'Weekend mixer for students and working professionals across all streams. Zero-ego referrals, CV diagnostics, and real human friendships.', cta: 'Request Invite', href: IU_LINKS.whatsappGroup },
  { tag: 'Pan-India Milestone', title: 'InteractUp Crosses 6,000+ Confident Builders', body: 'From 5,000 to 6,000+ active members! Together: 400+ business casing outlines solved and 300+ students helped conquer stage anxiety across 45+ campuses.', cta: 'Follow on LinkedIn', href: IU_LINKS.linkedin }
];

export const HUBS = [
  { id: 'delhi', name: 'New Delhi NCR', short: 'Delhi NCR', x: 196, y: 144, flagship: true, badge: 'Flagship Immersion Hub', chapters: '12+', circles: '8 Active', format: 'Immersion · STRAT-X', desc: 'Home to the University Immersion Program (New Delhi Edition), mock press arenas, market sprints, and national jury finales.' },
  { id: 'bengaluru', name: 'Bengaluru', short: 'Bengaluru', x: 186, y: 384, flagship: true, badge: 'Connect Circles Hub', chapters: '9+', circles: '10 Active', format: 'Offline Mixers · Nexus', desc: 'Active offline Connect Circle mixers, founder & student sessions, zero-ego referrals, and tech/design sprints.' },
  { id: 'mumbai', name: 'Mumbai', short: 'Mumbai', x: 116, y: 286, flagship: false, badge: 'Corporate & Audits Hub', chapters: '7+', circles: '5 Active', format: 'Mystery & Stock Audits', desc: 'High-energy case leagues, live retail & branch audit execution, and turncoat debate nights across premier campuses.' },
  { id: 'pune', name: 'Pune', short: 'Pune', x: 132, y: 312, flagship: false, badge: 'Student Chapter Hub', chapters: '6+', circles: '4 Active', format: 'Fluency Labs · JAMs', desc: 'Multidisciplinary student chapters uniting engineering, management, law, and liberal arts cohorts.' },
  { id: 'hyderabad', name: 'Hyderabad', short: 'Hyderabad', x: 218, y: 334, flagship: false, badge: 'Builder Hub', chapters: '5+', circles: '4 Active', format: 'Asset Audits · Circles', desc: 'Growing cohort executing field verification projects, hackathons, and cross-campus debates.' },
  { id: 'nagpur', name: 'Nagpur', short: 'Nagpur', x: 198, y: 286, flagship: false, badge: 'Central India Hub', chapters: '4+', circles: '3 Active', format: 'Speaking · Field Research', desc: 'Regional bridge connecting central India campuses straight into national InteractUp leagues.' },
  { id: 'kolkata', name: 'Kolkata', short: 'Kolkata', x: 326, y: 224, flagship: false, badge: 'East Debate Hub', chapters: '4+', circles: '3 Active', format: 'Mock Press · Theatre', desc: 'Deep debating, literary storytelling, and theatre expression powering east-zone national presence.' }
];

export const CERT_SAMPLE_DB = {
  'IU-CERT-2026-0001': {
    name: 'Aarav Sharma',
    college: 'Delhi Technological University',
    event: 'STRAT-X National Strategy Finals',
    rank: '1st Place · Block #001 Minted',
    issuer: 'Aditya Govil · Founder, InteractUp',
    date: 'May 2026',
    blocks: 4
  },
  'IU-CERT-2026-0042': {
    name: 'Ananya Rao',
    college: 'RV College of Engineering, Bengaluru',
    event: 'National Fluency & Turncoat League',
    rank: 'Finalist · Streak Level 5',
    issuer: 'Aditya Govil · Founder, InteractUp',
    date: 'May 2026',
    blocks: 2
  }
};

export const NCC_BENEFITS = [
  'Official Executive Offer Letter on formal InteractUp stationery',
  'Certificate of Tenure Completion with verifiable database ID',
  'Founder’s Office Letter of Recommendation (signed by Aditya Govil & Board)',
  'Lifetime access to InteractUp Executive Alum Guild & VC/mentor mixers',
  '20-Year Sovereign Board Profit Endowment & Annual Community Fund share'
];
