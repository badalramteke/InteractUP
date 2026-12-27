import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Brain,
  Briefcase,
  Check,
  Compass,
  Drama,
  Globe,
  HeartHandshake,
  Layers,
  Linkedin,
  MapPin,
  Menu,
  MessageCircle,
  Mic,
  Pause,
  Play,
  Rocket,
  Share2,
  Sparkles,
  Trophy,
  Users,
  X,
  Zap
} from 'lucide-react';
import {
  ANNOUNCEMENTS,
  AUDIENCES,
  AUDIENCE_KEYS,
  COLLEGE_BENEFITS,
  ECOSYSTEMS,
  IU_LINKS,
  NCC_BENEFITS
} from './data/content.js';
import {
  AnimatedList,
  BlurText,
  ChromaCard,
  CircularText,
  ClickSpark,
  CountUp,
  DecryptedText,
  Dock,
  GlareHover,
  Magnet,
  MagicBentoCard,
  MiniPulseBars,
  RotatingText,
  ScrollStack,
  ScrollVelocity,
  ShinyText,
  SplitText,
  StarBorder,
  TiltedCard
} from './components/reactbits/index.js';
import { PRESETS, applyPresetCss } from './components/3d/presets.js';
import { useSmoothScroll } from './hooks/useSmoothScroll.js';
import CustomCursor from './components/CustomCursor.jsx';
import SpeakerBooth from './components/SpeakerBooth.jsx';
import LazyArena from './components/LazyArena.jsx';
import { ActionToolsSection, LiveProjectsSection } from './components/ActionLab.jsx';
import CampusMap from './components/CampusMap.jsx';
import ConnectModal from './components/ConnectModal.jsx';
import TourModal from './components/TourModal.jsx';

// Lazy-load the heavy R3F WebGL scene so initial HTML/CSS/cards paint INSTANTLY!
const LazyR3FBackdrop = lazy(() => import('./components/3d/LazyR3FBackdrop.jsx'));

const ECO_META = {
  core: { icon: Users, accent: '#FF8A2B', badge: 'Free Track' },
  fluency: { icon: Mic, accent: '#FF9E44', badge: '4/Batch Cap' },
  theatre: { icon: Drama, accent: '#F4C46B', badge: 'Stage Art' },
  inspire: { icon: Zap, accent: '#FFB067', badge: 'VPs & Founders' },
  pros: { icon: Briefcase, accent: '#18E0B4', badge: 'Cross-Industry' },
  mind: { icon: Brain, accent: '#2CE5A7', badge: 'Invite-Only' },
  linkedin: { icon: Linkedin, accent: '#62A8FF', badge: 'Profile Growth' },
  live: { icon: Layers, accent: '#FF4D5A', badge: '45+ Cities' },
  blueprint: { icon: Compass, accent: '#FF758F', badge: 'MVP Lab' },
  startup: { icon: Rocket, accent: '#FF6B4A', badge: 'Funding Expos' },
  circle: { icon: HeartHandshake, accent: '#B89EFF', badge: 'Low-Ego' },
  social: { icon: Share2, accent: '#56E39F', badge: 'Civic Impact' },
  intl: { icon: Globe, accent: '#6EC8FF', badge: 'Global Meets' }
};

const ECO_FILTERS = [
  ['all', 'All Initiatives (13)'],
  ['soft', 'Soft Skills & Stage'],
  ['hard', 'Hard Skills & Careers'],
  ['exec', 'Execution & Startups'],
  ['well', 'Wellness & Global']
];

const BENEFIT_COLORS = ['#FF8A2B', '#18E0B4', '#FF4D5A', '#62A8FF', '#B89EFF', '#F4C46B', '#56E39F'];
const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function App() {
  const rootRef = useRef(null);
  const [audienceKey, setAudienceKey] = useState('student');
  const [pulseSignal, setPulseSignal] = useState(0);
  const [ecoFilter, setEcoFilter] = useState('all');
  const [connectRole, setConnectRole] = useState(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mount3D, setMount3D] = useState(false);
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Defer 3D WebGL mount until right after first paint so content loads INSTANTLY!
  useEffect(() => {
    const id = requestAnimationFrame(() => setTimeout(() => setMount3D(true), 60));
    return () => cancelAnimationFrame(id);
  }, []);

  const stagePreset = useMemo(() => ({
    ...PRESETS.chrome,
    name: 'interactup-obsidian',
    css: { ...PRESETS.chrome.css, bg: '#050505', ink: '#F7F3EA', muted: 'rgba(247, 243, 234, 0.7)', accent: '#FF8A2B' },
    fog: '#050505',
    exposure: 1.12,
    envIntensity: 1.2,
    lights: {
      ambient: 0.16,
      key: { color: '#FFF0D8', intensity: 1.8, position: [6, 8, 5] },
      points: [
        { color: '#FF8A2B', intensity: 22, position: [5, 2.5, 4] },
        { color: '#18E0B4', intensity: 15, position: [-5.5, -2, -2] }
      ]
    },
    bloom: { enabled: true, intensity: 0.36, threshold: 1.0 },
    fx: { grain: 0.032, chroma: 0 },
    particles: { deep: '#FF6B1A', crest: '#18E0B4', hot: '#FFF3E0' }
  }), []);

  useEffect(() => { applyPresetCss(stagePreset); }, [stagePreset]);
  useSmoothScroll(rootRef);

  const audience = AUDIENCES[audienceKey];
  const visibleEco = ecoFilter === 'all' ? ECOSYSTEMS : ECOSYSTEMS.filter((e) => e.cat === ecoFilter);

  const switchAudience = (key) => {
    setAudienceKey(key);
    setPulseSignal((n) => n + 1);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleHeroPrimary = () => {
    if (audience.primaryMode === 'booth') scrollToId('speaker-booth');
    else setConnectRole(audience.primaryMode);
  };

  const dockItems = [
    { icon: Globe, label: '3D Stage', onClick: () => scrollToId('top') },
    { icon: Layers, label: '13 Ecosystems', onClick: () => scrollToId('ecosystems') },
    { icon: Briefcase, label: 'CardSwap Audits', onClick: () => scrollToId('live-projects') },
    { icon: Mic, label: '30s Booth', onClick: () => scrollToId('speaker-booth') },
    { icon: Trophy, label: 'R3F Arena', onClick: () => scrollToId('streak-arena-anchor') },
    { icon: Compass, label: 'Circle Quiz', onClick: () => scrollToId('circle-quiz') },
    { icon: MapPin, label: '45+ Campuses', onClick: () => scrollToId('network') },
    { icon: MessageCircle, label: 'WhatsApp', onClick: () => window.open(IU_LINKS.whatsappGroup, '_blank', 'noopener,noreferrer') }
  ];

  const stackedBenefits = COLLEGE_BENEFITS.map((b, i) => ({ ...b, accent: BENEFIT_COLORS[i % BENEFIT_COLORS.length] }));

  return (
    <MotionConfig reducedMotion="user">
      {/* Instant CSS Aurora backdrop — 3D R3F canvas streams in smoothly after Frame 0! */}
      <div className="r3f-fixed-backdrop hero-css-aurora" aria-hidden="true">
        {mount3D && (
          <Suspense fallback={null}>
            <LazyR3FBackdrop preset={stagePreset} accentHex={audience.accentHex} isPaused={isPaused} pulseSignal={pulseSignal} />
          </Suspense>
        )}
      </div>

      <CustomCursor />

      <ClickSpark sparkColor="#FF8A2B" sparkCount={10} sparkRadius={26}>
        <div ref={rootRef} className="app-shell r3f-overlay">
          <a href="#main-content" className="skip-link visually-hidden">Skip to main content</a>

          <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container header-inner">
              <a href="#top" className="brand" aria-label="InteractUp Home">
                <span className="brand-mark" aria-hidden="true">
                  <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
                    <rect x="2" y="2" width="28" height="28" rx="8" fill="#FF8A2B" />
                    <path d="M11 21V15M16 23V9M21 21V13" stroke="#050505" strokeWidth="2.6" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="brand-text">INTERACT<span className="accent-text">UP</span></span>
                <span className="brand-badge">Fast 3D Stage</span>
              </a>

              <nav className="primary-nav" aria-label="Primary">
                <ul>
                  <li><a href="#ecosystems">Ecosystems</a></li>
                  <li><a href="#live-projects">Audits</a></li>
                  <li><a href="#speaker-booth">30s Booth</a></li>
                  <li><a href="#streak-arena-anchor">3D Arena</a></li>
                  <li><a href="#circle-quiz">Quiz</a></li>
                  <li><a href="#college-benefits">Chapters</a></li>
                </ul>
              </nav>

              <div className="header-actions">
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTourOpen(true)}>
                  <Sparkles size={14} /> Guide
                </button>
                <Magnet strength={0.22} padding={18}>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => setConnectRole('student')}>
                    Join Free
                  </button>
                </Magnet>
                <button
                  type="button"
                  className="menu-toggle"
                  aria-expanded={mobileMenu}
                  aria-label={mobileMenu ? 'Close menu' : 'Open menu'}
                  onClick={() => setMobileMenu((v) => !v)}
                >
                  {mobileMenu ? <X size={18} /> : <Menu size={18} />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {mobileMenu && (
                <motion.div className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                  <nav aria-label="Mobile">
                    <ul>
                      <li><a href="#ecosystems" onClick={() => setMobileMenu(false)}>13 Ecosystems</a></li>
                      <li><a href="#live-projects" onClick={() => setMobileMenu(false)}>Live Audits</a></li>
                      <li><a href="#speaker-booth" onClick={() => setMobileMenu(false)}>30s Booth</a></li>
                      <li><a href="#streak-arena-anchor" onClick={() => setMobileMenu(false)}>3D Streak Arena</a></li>
                      <li><a href="#circle-quiz" onClick={() => setMobileMenu(false)}>Circle Quiz</a></li>
                      <li><a href="#network" onClick={() => setMobileMenu(false)}>45+ Campuses</a></li>
                    </ul>
                    <div className="mobile-nav-cta">
                      <a href={IU_LINKS.whatsappGroup} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Join Official WhatsApp</a>
                    </div>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          <main id="main-content">
            {/* INSTANT-PAINT 3D HERO */}
            <section className="hero hero-r3f" id="top">
              <div className="container hero-content">
                <div className="hero-top-meta">
                  <span className="live-pill">
                    <span className="pulse-dot" aria-hidden="true" />
                    <DecryptedText text="6,000+ MEMBERS • 45+ CAMPUSES • 100% FREE" />
                  </span>
                  <button
                    type="button"
                    className="motion-toggle"
                    aria-label={isPaused ? 'Play 3D motion' : 'Pause 3D motion'}
                    onClick={() => setIsPaused((p) => !p)}
                  >
                    {isPaused ? <Play size={13} /> : <Pause size={13} />}
                    <span>{isPaused ? 'Play 3D' : 'Pause 3D'}</span>
                  </button>
                </div>

                <h1 className="hero-title" tabIndex={-1}>
                  <SplitText text="You don’t have to be great to start — " stagger={0.03} />
                  <em className="serif-accent">
                    <SplitText text="start to be great." delay={0.18} stagger={0.04} />
                  </em>
                </h1>

                <div className="rotating-row">
                  <ShinyText className="mono-label">BUILT FOR</ShinyText>
                  <RotatingText
                    words={['Public Speaking', 'Mystery Audits', 'Case Leagues', 'Connect Circles', 'Start-Up Pitches', 'Global Summits']}
                    className="rotating-badge"
                  />
                </div>

                <p className="hero-subtitle">
                  <BlurText text={audience.heroSub} delay={0.02} />
                </p>

                <div className="hero-cta-row">
                  <Magnet strength={0.2}>
                    <StarBorder color="#FF8A2B">
                      <button type="button" className="btn btn-primary btn-lg" onClick={handleHeroPrimary}>
                        {audience.primaryCta} <ArrowUpRight size={18} />
                      </button>
                    </StarBorder>
                  </Magnet>
                  <a href={IU_LINKS.whatsappGroup} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg">
                    Join Official WhatsApp
                  </a>
                  <a href={IU_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
                    LinkedIn ↗
                  </a>
                </div>

                <div className="lens-bar" aria-label="Personalize view by audience">
                  <span className="lens-label">Viewing as:</span>
                  <div className="lens-pills" role="tablist">
                    {AUDIENCE_KEYS.map((key) => {
                      const active = key === audienceKey;
                      return (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          className={`lens-pill ${active ? 'is-selected' : ''}`}
                          onClick={() => switchAudience(key)}
                        >
                          {active && (
                            <motion.span layoutId="heroLensPill" className="lens-pill-bg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                          )}
                          <span className="rel-z">{AUDIENCES[key].shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* MagicBento Visual KPI Row (Not boring text!) */}
                <div className="hero-bento-row">
                  <MagicBentoCard accent="#FF8A2B" className="hero-kpi">
                    <span className="mono-label">Members</span>
                    <strong><CountUp to={6000} suffix="+" /></strong>
                    <MiniPulseBars color="#FF8A2B" bars={[40, 58, 72, 66, 84, 96]} />
                  </MagicBentoCard>
                  <MagicBentoCard accent="#18E0B4" className="hero-kpi">
                    <span className="mono-label">Campuses</span>
                    <strong><CountUp to={45} suffix="+" /></strong>
                    <MiniPulseBars color="#18E0B4" bars={[50, 62, 55, 78, 86, 94]} />
                  </MagicBentoCard>
                  <MagicBentoCard accent="#FF4D5A" className="hero-kpi">
                    <span className="mono-label">Case Outlines</span>
                    <strong><CountUp to={400} suffix="+" /></strong>
                    <MiniPulseBars color="#FF4D5A" bars={[36, 70, 60, 88, 74, 92]} />
                  </MagicBentoCard>
                  <MagicBentoCard accent="#F4C46B" className="hero-kpi">
                    <span className="mono-label">Ecosystems</span>
                    <strong><CountUp to={13} suffix="+" /></strong>
                    <MiniPulseBars color="#F4C46B" bars={[48, 66, 78, 82, 90, 100]} />
                  </MagicBentoCard>
                </div>

                <div className="hero-seal" aria-hidden="true">
                  <CircularText text="INTERACTUP • 6000+ BUILDERS • 45+ CAMPUSES • " size={126} />
                </div>
              </div>
            </section>

            {/* DUAL COUNTER-DIRECTIONAL SCROLL VELOCITY MARQUEES */}
            <div className="velocity-band glass-strip">
              <ScrollVelocity
                baseVelocity={-20}
                items={['Public Speaking', 'Connect Circles', 'STRAT-X National', 'Mystery Audits', 'New Delhi Immersion', 'Nexus Hackathon']}
              />
              <ScrollVelocity
                baseVelocity={18}
                items={['Mind Nutrients', 'InteractUp International', 'Start-Up Group', 'Blueprint Syndicate', 'Theatre Group', 'LinkedIn Branding']}
              />
            </div>

            {/* 4-AUDIENCE INTERACTIVE TRACKS */}
            <section className="section r3f-section" id="audiences">
              <div className="container">
                <div className="section-head">
                  <span className="eyebrow">Our Work Promise · Development &amp; Happiness</span>
                  <h2>Pathways for <em className="serif-accent">students, colleges, brands</em> &amp; builders.</h2>
                </div>

                <div className="tablist" role="tablist" aria-label="InteractUp audience tracks">
                  {AUDIENCE_KEYS.map((key) => {
                    const item = AUDIENCES[key];
                    const active = key === audienceKey;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        id={`tab-${key}`}
                        className="tab-btn"
                        aria-selected={active}
                        onClick={() => switchAudience(key)}
                      >
                        <span className="tab-index">{item.index}</span>
                        <span className="tab-text">{item.tabLabel}</span>
                        {active && <motion.span layoutId="tabUnderline" className="tab-underline" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={audience.key}
                    role="tabpanel"
                    aria-labelledby={`tab-${audience.key}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <TiltedCard className="panel-card glass-panel" maxTilt={3.5}>
                      <div className="panel-copy">
                        <span className={`pill pill-${audience.accentVar}`}>{audience.pill}</span>
                        <h3>{audience.cardTitle}</h3>
                        <p>{audience.cardDesc}</p>
                        <ul className="feature-checklist">
                          {audience.checklist.map((item) => (
                            <li key={item}><Check size={16} className="check-ico" /> <span>{item}</span></li>
                          ))}
                        </ul>
                        <div className="panel-actions">
                          {audience.cardPrimaryModal ? (
                            <button type="button" className="btn btn-primary" onClick={() => setConnectRole(audience.cardPrimaryModal)}>{audience.cardPrimaryCta}</button>
                          ) : (
                            <a href={audience.cardPrimaryHref} className="btn btn-primary">{audience.cardPrimaryCta}</a>
                          )}
                          <a href={audience.cardSecondaryExternal || audience.cardSecondaryHref} target={audience.cardSecondaryExternal ? '_blank' : undefined} rel="noopener noreferrer" className="btn btn-outline">
                            {audience.cardSecondaryCta} <ArrowUpRight size={14} />
                          </a>
                        </div>
                      </div>
                      <div className="panel-visual">
                        <div className="stat-bento">
                          {audience.bento.map((tile) => (
                            <GlareHover key={tile.k} className={`bento-tile ${tile.tone !== 'neutral' ? `${tile.tone}-tile` : ''}`}>
                              <span className="bento-k">{tile.k}</span>
                              <span className="bento-v">{tile.v}</span>
                              <span className="bento-s">{tile.s}</span>
                            </GlareHover>
                          ))}
                          <div className="bento-tile span-2">
                            <span className="bento-k">{audience.trackTitle}</span>
                            <div className="track-steps">
                              {audience.trackSteps.map((s, i) => <span key={i}>{s}</span>)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </TiltedCard>
                  </motion.div>
                </AnimatePresence>
              </div>
            </section>

            {/* 13 ECOSYSTEMS — REACT BITS CHROMACARD GRID */}
            <section className="section r3f-section" id="ecosystems">
              <div className="container">
                <div className="section-head">
                  <span className="eyebrow">ChromaGrid • 13+ Specialized Ecosystems</span>
                  <h2>Every arena under <em className="serif-accent">one free roof.</em></h2>
                </div>

                <div className="program-filters" role="group" aria-label="Filter ecosystems">
                  {ECO_FILTERS.map(([id, label]) => {
                    const active = ecoFilter === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        className={`filter-chip ${active ? 'is-active' : ''}`}
                        aria-pressed={active}
                        onClick={() => setEcoFilter(id)}
                      >
                        {active && <motion.span layoutId="ecoFilterBg" className="filter-chip-bg" transition={{ type: 'spring', stiffness: 360, damping: 30 }} />}
                        <span className="rel-z">{label}</span>
                      </button>
                    );
                  })}
                </div>

                <motion.div layout className="eco-grid">
                  <AnimatePresence mode="popLayout">
                    {visibleEco.map((eco) => {
                      const m = ECO_META[eco.id] || { icon: Sparkles, accent: '#FF8A2B', badge: 'Active' };
                      return (
                        <motion.div key={eco.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.22 }}>
                          <ChromaCard
                            icon={m.icon}
                            accent={m.accent}
                            badge={m.badge}
                            title={eco.title}
                            desc={eco.desc}
                            meta={eco.tag}
                            onClick={() => setConnectRole('student')}
                          />
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              </div>
            </section>

            {/* CARDSWAP 3D STACKED DECK — LIVE AUDITS */}
            <LiveProjectsSection onConnect={(r) => setConnectRole(r)} />

            {/* 30-SECOND SPEAKER BOOTH */}
            <SpeakerBooth />

            {/* LAZY-MOUNTED SECOND R3F 3D SCENE */}
            <LazyArena />

            {/* CIRCLE QUIZ + LINKEDIN BUILDER */}
            <ActionToolsSection />

            {/* STICKY SCROLLSTACK — 7 COLLEGE CHAPTER BENEFITS */}
            <section className="section r3f-section" id="college-benefits">
              <div className="container">
                <div className="section-head">
                  <span className="eyebrow">ScrollStack • College Partnerships</span>
                  <h2>7 benefits partner campuses <em className="serif-accent">cannot ignore.</em></h2>
                  <p className="section-desc">Scroll smoothly — watch each chapter benefit card stack with live depth scaling.</p>
                </div>
                <ScrollStack items={stackedBenefits} />

                <div className="community-split" style={{ marginTop: 64 }}>
                  <div>
                    <span className="eyebrow" style={{ marginBottom: 14, display: 'block' }}>AnimatedList • Live Announcements</span>
                    <AnimatedList
                      items={ANNOUNCEMENTS}
                      renderItem={(a) => (
                        <div className="announce-row-card">
                          <span className="pill pill-amber">{a.tag}</span>
                          <h3>{a.title}</h3>
                          <p>{a.body}</p>
                          <a href={a.href} target="_blank" rel="noopener noreferrer" className="btn-link icon-inline">
                            {a.cta} <ArrowUpRight size={14} />
                          </a>
                        </div>
                      )}
                    />
                  </div>

                  <MagicBentoCard accent="#FF8A2B" className="ncc-card glass-panel">
                    <div className="ncc-head">
                      <span className="rb-chroma-icon" style={{ '--chroma': '#FF8A2B' }}><Award size={22} /></span>
                      <div>
                        <span className="mono-label">NATIONAL CORE COMMITTEE</span>
                        <h3>Founder-Backed Charter</h3>
                      </div>
                    </div>
                    <p>Founded by <strong>Aditya Govil</strong>. Active student &amp; alumni leaders receive verified institutional credentials:</p>
                    <ul className="feature-checklist">
                      {NCC_BENEFITS.map((item) => (
                        <li key={item}><Check size={15} className="check-ico" /> <span>{item}</span></li>
                      ))}
                    </ul>
                    <a href={IU_LINKS.whatsappVolunteer} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                      Apply to Volunteer (WhatsApp) <ArrowUpRight size={14} />
                    </a>
                  </MagicBentoCard>
                </div>
              </div>
            </section>

            <CampusMap onConnect={(r) => setConnectRole(r)} />

            <section className="section r3f-section">
              <div className="container">
                <MagicBentoCard accent="#FF8A2B" className="cta-band glass-panel">
                  <div>
                    <span className="eyebrow">Direct Reach • Real Humans</span>
                    <h2>Take the mic, launch a chapter, or audit 45+ cities.</h2>
                    <p><strong>{IU_LINKS.emailText}</strong> · WhatsApp <strong>{IU_LINKS.phone}</strong>. Zero fees for students, real execution for partners.</p>
                  </div>
                  <div className="cta-band-actions">
                    <Magnet strength={0.2}>
                      <a href={IU_LINKS.whatsappDirect} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                        Chat on WhatsApp <ArrowUpRight size={17} />
                      </a>
                    </Magnet>
                    <button type="button" className="btn btn-outline btn-lg" onClick={() => setConnectRole('college')}>
                      Open a Collab
                    </button>
                  </div>
                </MagicBentoCard>
              </div>
            </section>
          </main>

          <footer className="site-footer glass-footer">
            <div className="container footer-inner">
              <div className="footer-brand">
                <span className="brand-text">INTERACT<span className="accent-text">UP</span></span>
                <p>Interactive 3D identity for InteractUp National Hackathon Round 1. Official data: <a href={IU_LINKS.website} target="_blank" rel="noopener noreferrer">interactup.in</a>.</p>
                <div className="footer-socials">
                  <a href={IU_LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a href={IU_LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                  <a href={IU_LINKS.whatsappGroup} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                  <a href={IU_LINKS.email}>{IU_LINKS.emailText}</a>
                </div>
              </div>
              <div className="footer-links">
                <div>
                  <h4>Explore</h4>
                  <ul>
                    <li><a href="#ecosystems">13 Ecosystems</a></li>
                    <li><a href="#live-projects">CardSwap Audits</a></li>
                    <li><a href="#speaker-booth">30s Booth</a></li>
                    <li><a href="#streak-arena-anchor">3D Arena</a></li>
                  </ul>
                </div>
                <div>
                  <h4>Act Now</h4>
                  <ul>
                    <li><a href="#circle-quiz">Circle Quiz</a></li>
                    <li><button type="button" className="footer-link-btn" onClick={() => setConnectRole('college')}>College Chapter</button></li>
                    <li><button type="button" className="footer-link-btn" onClick={() => setConnectRole('brand')}>Brand / Audit</button></li>
                    <li><a href={IU_LINKS.whatsappVolunteer} target="_blank" rel="noopener noreferrer">Join NCC</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="container footer-bottom">
              <span>© 2026 InteractUp Community · Founder: Aditya Govil</span>
              <span className="mono-label">Lazy R3F · ChromaGrid · CardSwap · ScrollStack · AnimatedList</span>
            </div>
          </footer>

          <Dock items={dockItems} />
          <ConnectModal openRole={connectRole} onClose={() => setConnectRole(null)} />
          <TourModal isOpen={tourOpen} onClose={() => setTourOpen(false)} />
        </div>
      </ClickSpark>
    </MotionConfig>
  );
}
