import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Compass,
  Globe,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Mic,
  Pause,
  Play,
  Sparkles,
  Trophy,
  X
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
  BlurText,
  CircularText,
  ClickSpark,
  CountUp,
  DecryptedText,
  Dock,
  Magnet,
  RotatingText,
  ScrollVelocity,
  ShinyText,
  SplitText,
  SpotlightCard,
  StarBorder,
  TiltedCard
} from './components/reactbits/index.js';
import HeroScene3D from './components/HeroScene3D.jsx';
import SpeakerBooth from './components/SpeakerBooth.jsx';
import StreakArena3D from './components/StreakArena3D.jsx';
import { ActionToolsSection, LiveProjectsSection } from './components/ActionLab.jsx';
import CampusMap from './components/CampusMap.jsx';
import ConnectModal from './components/ConnectModal.jsx';
import TourModal from './components/TourModal.jsx';

gsap.registerPlugin(ScrollTrigger);

const ECO_FILTERS = [
  ['all', 'All Initiatives (13)'],
  ['soft', 'Soft Skills & Stage'],
  ['hard', 'Hard Skills & Careers'],
  ['exec', 'Execution & Startups'],
  ['well', 'Wellness & Global']
];

const scrollToId = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function App() {
  const rootRef = useRef(null);
  const [audienceKey, setAudienceKey] = useState('student');
  const [pulseSignal, setPulseSignal] = useState(0);
  const [ecoFilter, setEcoFilter] = useState('all');
  const [connectRole, setConnectRole] = useState(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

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

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.to('.scroll-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom bottom', scrub: 0.25 }
      });
      gsap.utils.toArray('.gs-reveal').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const handleHeroPrimary = () => {
    if (audience.primaryMode === 'booth') scrollToId('speaker-booth');
    else setConnectRole(audience.primaryMode);
  };

  const dockItems = [
    { icon: Globe, label: 'Home 3D', onClick: () => scrollToId('top') },
    { icon: Layers, label: '13 Ecosystems', onClick: () => scrollToId('ecosystems') },
    { icon: Briefcase, label: 'Live Audits', onClick: () => scrollToId('live-projects') },
    { icon: Mic, label: '30s Booth', onClick: () => scrollToId('speaker-booth') },
    { icon: Trophy, label: '3D Arena', onClick: () => scrollToId('streak-arena') },
    { icon: Compass, label: 'Circle Quiz', onClick: () => scrollToId('circle-quiz') },
    { icon: MapPin, label: '45+ Campuses', onClick: () => scrollToId('network') },
    { icon: MessageCircle, label: 'WhatsApp', onClick: () => window.open(IU_LINKS.whatsappGroup, '_blank', 'noopener,noreferrer') }
  ];

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark sparkColor="#FF8A2B" sparkCount={10} sparkRadius={26}>
        <div ref={rootRef} className="app-shell">
          <a href="#main-content" className="skip-link visually-hidden">Skip to main content</a>

          <div className="scroll-progress-track" aria-hidden="true">
            <div className="scroll-progress-bar" />
          </div>

          {/* HEADER */}
          <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container header-inner">
              <a href="#top" className="brand" aria-label="InteractUp Home">
                <span className="brand-mark" aria-hidden="true">
                  <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
                    <rect x="2" y="2" width="28" height="28" rx="8" fill="#FF8A2B" />
                    <path d="M11 21V15M16 23V9M21 21V13" stroke="#07080C" strokeWidth="2.6" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="brand-text">INTERACT<span className="accent-text">UP</span></span>
                <span className="brand-badge">Accelerating Potential</span>
              </a>

              <nav className="primary-nav" aria-label="Primary">
                <ul>
                  <li><a href="#ecosystems">13 Ecosystems</a></li>
                  <li><a href="#live-projects">Live Audits</a></li>
                  <li><a href="#speaker-booth">30s Booth</a></li>
                  <li><a href="#streak-arena">3D Arena</a></li>
                  <li><a href="#circle-quiz">Circle Quiz</a></li>
                  <li><a href="#network">45+ Campuses</a></li>
                </ul>
              </nav>

              <div className="header-actions">
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTourOpen(true)}>
                  <Sparkles size={14} /> Judge Tour
                </button>
                <Magnet strength={0.25} padding={20}>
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
                <motion.div
                  className="mobile-nav"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <nav aria-label="Mobile">
                    <ul>
                      <li><a href="#ecosystems" onClick={() => setMobileMenu(false)}>13 Ecosystems</a></li>
                      <li><a href="#live-projects" onClick={() => setMobileMenu(false)}>Live Audits</a></li>
                      <li><a href="#speaker-booth" onClick={() => setMobileMenu(false)}>30s Speaker Booth</a></li>
                      <li><a href="#streak-arena" onClick={() => setMobileMenu(false)}>3D Streak Arena</a></li>
                      <li><a href="#circle-quiz" onClick={() => setMobileMenu(false)}>Find Your Circle</a></li>
                      <li><a href="#network" onClick={() => setMobileMenu(false)}>45+ Campuses</a></li>
                    </ul>
                    <div className="mobile-nav-cta">
                      <a href={IU_LINKS.whatsappGroup} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Join Official WhatsApp</a>
                      <button type="button" className="btn btn-ghost" onClick={() => { setMobileMenu(false); setTourOpen(true); }}>Quick Judge Tour</button>
                    </div>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          <main id="main-content">
            {/* 3D HERO */}
            <section className="hero" id="top">
              <div className="hero-stage" aria-hidden="true">
                <HeroScene3D accentHex={audience.accentHex} isPaused={isPaused} pulseSignal={pulseSignal} />
                <div className="stage-glow stage-glow-a" />
                <div className="stage-glow stage-glow-b" />
              </div>

              <div className="container hero-content">
                <div className="hero-top-meta">
                  <span className="live-pill">
                    <span className="pulse-dot" aria-hidden="true" />
                    <DecryptedText text="6,000+ MEMBERS • 45+ CAMPUSES • 100% FREE" />
                  </span>
                  <button
                    type="button"
                    className="motion-toggle"
                    aria-label={isPaused ? 'Play 3D stage motion' : 'Pause 3D stage motion'}
                    onClick={() => setIsPaused((p) => !p)}
                  >
                    {isPaused ? <Play size={13} /> : <Pause size={13} />}
                    <span>{isPaused ? 'Play 3D' : 'Pause 3D'}</span>
                  </button>
                </div>

                <h1 className="hero-title" tabIndex={-1}>
                  <SplitText text="You don’t have to be great to start — " stagger={0.04} />
                  <em className="serif-accent">
                    <SplitText text="start to be great." delay={0.32} stagger={0.06} />
                  </em>
                </h1>

                <div className="rotating-row">
                  <ShinyText className="mono-label">BUILT FOR</ShinyText>
                  <RotatingText
                    words={['Public Speaking', 'Mystery Audits', 'Case Leagues', 'Connect Circles', 'Start-Up Pitches', 'Global Summits']}
                    className="rotating-badge"
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={audience.key}
                    className="hero-subtitle"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <BlurText text={audience.heroSub} delay={0.02} />
                  </motion.p>
                </AnimatePresence>

                <div className="hero-cta-row">
                  <Magnet strength={0.22}>
                    <StarBorder color="#FF8A2B">
                      <button type="button" className="btn btn-primary btn-lg" onClick={handleHeroPrimary}>
                        {audience.primaryCta} <ArrowUpRight size={18} />
                      </button>
                    </StarBorder>
                  </Magnet>
                  <Magnet strength={0.18}>
                    <a href={IU_LINKS.whatsappGroup} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg">
                      Join Official WhatsApp
                    </a>
                  </Magnet>
                  <a href={IU_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
                    LinkedIn ↗
                  </a>
                </div>

                {/* Audience Lens Switcher */}
                <div className="lens-bar" aria-label="Personalize view by audience">
                  <span className="lens-label">Viewing as:</span>
                  <div className="lens-pills" role="tablist" aria-label="Select your audience">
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
                            <motion.span
                              layoutId="heroLensPill"
                              className="lens-pill-bg"
                              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            />
                          )}
                          <span className="rel-z">{AUDIENCES[key].shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live CountUp Impact Strip */}
                <dl className="metrics-strip" aria-label="Verified InteractUp scale">
                  <div className="metric-item"><dt>Members Pan-India</dt><dd><CountUp to={6000} suffix="+" /></dd></div>
                  <div className="metric-item"><dt>Campus Chapters</dt><dd><CountUp to={45} suffix="+" /></dd></div>
                  <div className="metric-item"><dt>Casing Outlines</dt><dd><CountUp to={400} suffix="+" /></dd></div>
                  <div className="metric-item"><dt>Ecosystems</dt><dd><CountUp to={13} suffix="+" /></dd></div>
                </dl>

                <div className="hero-seal" aria-hidden="true">
                  <CircularText text="INTERACTUP • 6000+ BUILDERS • 45+ CAMPUSES • " size={132} />
                </div>
              </div>
            </section>

            {/* REACT BITS SCROLL VELOCITY MARQUEE */}
            <div className="velocity-band">
              <ScrollVelocity
                baseVelocity={-24}
                items={['Public Speaking', 'Connect Circles', 'STRAT-X National', 'Mystery Audits', 'New Delhi Immersion', 'Nexus Hackathon', 'Mind Nutrients', 'InteractUp International']}
              />
            </div>

            {/* 4-AUDIENCE DEEP DIVE */}
            <section className="section audience-section" id="audiences">
              <div className="container">
                <div className="section-head gs-reveal">
                  <span className="eyebrow">Our Work Promise · Development &amp; Happiness</span>
                  <h2>Pathways for <em className="serif-accent">students, colleges, brands</em> &amp; builders.</h2>
                </div>

                <div className="tablist gs-reveal" role="tablist" aria-label="InteractUp audience tracks">
                  {AUDIENCE_KEYS.map((key, idx) => {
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
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                            e.preventDefault();
                            const dir = e.key === 'ArrowRight' ? 1 : -1;
                            const nextKey = AUDIENCE_KEYS[(idx + dir + AUDIENCE_KEYS.length) % AUDIENCE_KEYS.length];
                            switchAudience(nextKey);
                            document.getElementById(`tab-${nextKey}`)?.focus();
                          }
                        }}
                      >
                        <span className="tab-index">{item.index}</span>
                        <span className="tab-text">{item.tabLabel}</span>
                        {active && (
                          <motion.span
                            layoutId="tabUnderline"
                            className="tab-underline"
                            transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={audience.key}
                    role="tabpanel"
                    aria-labelledby={`tab-${audience.key}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                  >
                    <TiltedCard className="panel-card" maxTilt={3.5}>
                      <div className="panel-copy">
                        <span className={`pill pill-${audience.accentVar}`}>{audience.pill}</span>
                        <h3>{audience.cardTitle}</h3>
                        <p>{audience.cardDesc}</p>
                        <ul className="feature-checklist">
                          {audience.checklist.map((item) => (
                            <li key={item}>
                              <Check size={16} className="check-ico" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="panel-actions">
                          {audience.cardPrimaryModal ? (
                            <button type="button" className="btn btn-primary" onClick={() => setConnectRole(audience.cardPrimaryModal)}>
                              {audience.cardPrimaryCta}
                            </button>
                          ) : (
                            <a href={audience.cardPrimaryHref} className="btn btn-primary">{audience.cardPrimaryCta}</a>
                          )}
                          {audience.cardSecondaryExternal ? (
                            <a href={audience.cardSecondaryExternal} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                              {audience.cardSecondaryCta} <ArrowUpRight size={14} />
                            </a>
                          ) : (
                            <a href={audience.cardSecondaryHref} className="btn btn-ghost">{audience.cardSecondaryCta}</a>
                          )}
                        </div>
                      </div>
                      <div className="panel-visual">
                        <div className="stat-bento">
                          {audience.bento.map((tile) => (
                            <div key={tile.k} className={`bento-tile ${tile.tone !== 'neutral' ? `${tile.tone}-tile` : ''}`}>
                              <span className="bento-k">{tile.k}</span>
                              <span className="bento-v">{tile.v}</span>
                              <span className="bento-s">{tile.s}</span>
                            </div>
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

            {/* ALL 13 REAL ECOSYSTEMS */}
            <section className="section ecosystems-section" id="ecosystems">
              <div className="container">
                <div className="section-head gs-reveal">
                  <span className="eyebrow">13+ Specialized Ecosystems</span>
                  <h2>Everything under <em className="serif-accent">one free roof.</em></h2>
                  <p className="section-desc">From conquering stage fear and financial valuations to live audits, theatre, and monthly global summits.</p>
                </div>

                <div className="program-filters gs-reveal" role="group" aria-label="Filter ecosystems">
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
                        {active && (
                          <motion.span
                            layoutId="ecoFilterBg"
                            className="filter-chip-bg"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          />
                        )}
                        <span className="rel-z">{label}</span>
                      </button>
                    );
                  })}
                </div>

                <motion.div layout className="eco-grid">
                  <AnimatePresence mode="popLayout">
                    {visibleEco.map((eco) => (
                      <motion.div
                        key={eco.id}
                        layout
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.25 }}
                      >
                        <SpotlightCard className="eco-card" spotlightColor={eco.cat === 'hard' ? 'rgba(24,224,180,0.2)' : eco.cat === 'exec' ? 'rgba(255,77,90,0.2)' : 'rgba(255,138,43,0.2)'}>
                          <span className="mono-label eco-tag">{eco.tag}</span>
                          <h3>{eco.title}</h3>
                          <p>{eco.desc}</p>
                        </SpotlightCard>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>
            </section>

            {/* LIVE PROJECTS & AUDITS */}
            <LiveProjectsSection onConnect={(r) => setConnectRole(r)} />

            {/* 30-SECOND SPEAKER BOOTH */}
            <SpeakerBooth />

            {/* REAL 3D STREAK ARENA + CERTIFICATE VERIFIER */}
            <StreakArena3D />

            {/* INTERACTIVE CIRCLE QUIZ + LINKEDIN POST BUILDER */}
            <ActionToolsSection />

            {/* 7 COLLEGE BENEFITS + ANNOUNCEMENTS + NCC */}
            <section className="section college-section" id="college-benefits">
              <div className="container">
                <div className="section-head gs-reveal">
                  <span className="eyebrow">College &amp; University Partnerships</span>
                  <h2>7 benefits that partner campuses <em className="serif-accent">cannot ignore.</em></h2>
                </div>

                <div className="benefits-grid gs-reveal">
                  {COLLEGE_BENEFITS.map((b) => (
                    <TiltedCard key={b.n} className="benefit-card" maxTilt={5}>
                      <span className="benefit-num">{b.n}</span>
                      <span className="mono-label">{b.k}</span>
                      <h3>{b.t}</h3>
                      <p>{b.d}</p>
                    </TiltedCard>
                  ))}
                </div>

                {/* Live Hub Announcements + Core Committee Charter */}
                <div className="community-split gs-reveal">
                  <div className="announce-stack">
                    <span className="eyebrow">Live Hub Console · Announcements</span>
                    {ANNOUNCEMENTS.map((a) => (
                      <SpotlightCard key={a.title} className="announce-card">
                        <span className="pill pill-amber">{a.tag}</span>
                        <h3>{a.title}</h3>
                        <p>{a.body}</p>
                        <a href={a.href} target="_blank" rel="noopener noreferrer" className="btn-link icon-inline">
                          {a.cta} <ArrowUpRight size={14} />
                        </a>
                      </SpotlightCard>
                    ))}
                  </div>

                  <div className="ncc-card">
                    <div className="ncc-head">
                      <Award size={24} className="accent-amber" />
                      <div>
                        <span className="mono-label">NATIONAL CORE COMMITTEE</span>
                        <h3>Founder-Backed Volunteer Charter</h3>
                      </div>
                    </div>
                    <p>Founded by <strong>Aditya Govil</strong>. Active student &amp; alumni leaders steering InteractUp receive verified institutional credentials:</p>
                    <ul className="feature-checklist">
                      {NCC_BENEFITS.map((item) => (
                        <li key={item}><Check size={15} className="check-ico" /> <span>{item}</span></li>
                      ))}
                    </ul>
                    <div className="panel-actions">
                      <a href={IU_LINKS.whatsappVolunteer} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                        Apply to Volunteer (WhatsApp) <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* PAN-INDIA CAMPUS MAP */}
            <CampusMap onConnect={(r) => setConnectRole(r)} />

            {/* FINAL CTA BAND */}
            <section className="section cta-section">
              <div className="container">
                <div className="cta-band gs-reveal">
                  <div>
                    <span className="eyebrow">Direct Reach • Real Humans</span>
                    <h2>Take the mic, launch a chapter, or audit 45+ cities.</h2>
                    <p>
                      Official contact: <strong>{IU_LINKS.emailText}</strong> · WhatsApp <strong>{IU_LINKS.phone}</strong>. Zero fees for students, real execution for partners.
                    </p>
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
                </div>
              </div>
            </section>
          </main>

          {/* FOOTER */}
          <footer className="site-footer">
            <div className="container footer-inner">
              <div className="footer-brand">
                <span className="brand-text">INTERACT<span className="accent-text">UP</span></span>
                <p>
                  Reimagined 3D digital identity for InteractUp National Hackathon Round 1. Grounded in authentic data from{' '}
                  <a href={IU_LINKS.website} target="_blank" rel="noopener noreferrer">interactup.in</a>.
                </p>
                <div className="footer-socials">
                  <a href={IU_LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a href={IU_LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                  <a href={IU_LINKS.whatsappGroup} target="_blank" rel="noopener noreferrer">WhatsApp Community</a>
                  <a href={IU_LINKS.email}>{IU_LINKS.emailText}</a>
                </div>
              </div>
              <div className="footer-links">
                <div>
                  <h4>Explore</h4>
                  <ul>
                    <li><a href="#ecosystems">13 Ecosystems</a></li>
                    <li><a href="#live-projects">Live Audits</a></li>
                    <li><a href="#speaker-booth">30s Speaker Booth</a></li>
                    <li><a href="#streak-arena">3D Streak Arena</a></li>
                  </ul>
                </div>
                <div>
                  <h4>Act Now</h4>
                  <ul>
                    <li><a href="#circle-quiz">Find Your Circle</a></li>
                    <li><button type="button" className="footer-link-btn" onClick={() => setConnectRole('college')}>College Chapter</button></li>
                    <li><button type="button" className="footer-link-btn" onClick={() => setConnectRole('brand')}>Brand / Audit Brief</button></li>
                    <li><a href={IU_LINKS.whatsappVolunteer} target="_blank" rel="noopener noreferrer">Join NCC</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="container footer-bottom">
              <span>© 2026 InteractUp Community Redesign · Founder: Aditya Govil · Hackathon Round 1</span>
              <span className="mono-label">React 18 · Three.js · React Bits · GSAP · Framer Motion</span>
            </div>
          </footer>

          {/* React Bits Magnifying Bottom Navigation Dock */}
          <Dock items={dockItems} />

          <ConnectModal openRole={connectRole} onClose={() => setConnectRole(null)} />
          <TourModal isOpen={tourOpen} onClose={() => setTourOpen(false)} />
        </div>
      </ClickSpark>
    </MotionConfig>
  );
}
