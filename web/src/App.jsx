import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Menu, Pause, Play, Sparkles, X } from 'lucide-react';
import { AUDIENCES, AUDIENCE_KEYS, JOURNEY_STEPS, PROGRAMS } from './data/content.js';
import HeroScene3D from './components/HeroScene3D.jsx';
import TiltCard from './components/TiltCard.jsx';
import SpeakerBooth from './components/SpeakerBooth.jsx';
import CampusMap from './components/CampusMap.jsx';
import ConnectModal from './components/ConnectModal.jsx';
import TourModal from './components/TourModal.jsx';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = [
  ['all', 'All Flagships'],
  ['speaking', 'Speaking'],
  ['competition', 'Competitions'],
  ['immersion', 'Immersion'],
  ['community', 'Community']
];

export default function App() {
  const rootRef = useRef(null);
  const [audienceKey, setAudienceKey] = useState('student');
  const [pulseSignal, setPulseSignal] = useState(0);
  const [programFilter, setProgramFilter] = useState('all');
  const [connectRole, setConnectRole] = useState(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const audience = AUDIENCES[audienceKey];
  const visiblePrograms = programFilter === 'all' ? PROGRAMS : PROGRAMS.filter((p) => p.category === programFilter);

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

  // GSAP + ScrollTrigger Choreography
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Top scroll progress laser bar
      gsap.to('.scroll-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25
        }
      });

      // Cinematic Hero Entrance
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      // Scroll-triggered reveals across sections
      gsap.utils.toArray('.gs-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          }
        });
      });

      // Timeline step stagger
      gsap.from('.timeline-step', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.journey-timeline',
          start: 'top 84%',
          once: true
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleHeroPrimary = () => {
    if (audience.primaryMode === 'booth') {
      document.getElementById('speaker-booth')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setConnectRole(audience.primaryMode);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="app-shell">
        <a href="#main-content" className="skip-link visually-hidden">Skip to main content</a>

        {/* GSAP Scroll Laser Bar */}
        <div className="scroll-progress-track" aria-hidden="true">
          <div className="scroll-progress-bar" />
        </div>

        {/* Sticky Glass Header */}
        <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
          <div className="container header-inner">
            <a href="#top" className="brand" aria-label="InteractUp Home">
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
                  <rect x="2" y="2" width="28" height="28" rx="8" fill="#FF8A2B" />
                  <path d="M11 21V15M16 23V9M21 21V13" stroke="#07080C" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </span>
              <span className="brand-text">Interact<span className="accent-text">Up</span></span>
              <span className="brand-badge">3D Youth Stage</span>
            </a>

            <nav className="primary-nav" aria-label="Primary">
              <ul>
                <li><a href="#audiences">Audiences</a></li>
                <li><a href="#speaker-booth">Speaker Booth</a></li>
                <li><a href="#programs">Flagships</a></li>
                <li><a href="#network">45+ Campuses</a></li>
                <li><a href="#journey">Journey</a></li>
              </ul>
            </nav>

            <div className="header-actions">
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTourOpen(true)}>
                <Sparkles size={14} /> Judge Tour
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setConnectRole('student')}>
                Join Stage
              </button>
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
                transition={{ duration: 0.22 }}
              >
                <nav aria-label="Mobile">
                  <ul>
                    <li><a href="#audiences" onClick={() => setMobileMenu(false)}>Audiences</a></li>
                    <li><a href="#speaker-booth" onClick={() => setMobileMenu(false)}>Speaker Booth</a></li>
                    <li><a href="#programs" onClick={() => setMobileMenu(false)}>Flagships</a></li>
                    <li><a href="#network" onClick={() => setMobileMenu(false)}>45+ Campuses</a></li>
                    <li><a href="#journey" onClick={() => setMobileMenu(false)}>Journey</a></li>
                  </ul>
                  <div className="mobile-nav-cta">
                    <button type="button" className="btn btn-primary" onClick={() => { setMobileMenu(false); setConnectRole('student'); }}>Join the Open Stage</button>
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
              <div className="hero-top-meta hero-stagger">
                <span className="live-pill">
                  <span className="pulse-dot" aria-hidden="true" />
                  45+ Campuses · New Delhi NCR Immersion · React + Three.js + GSAP
                </span>
                <button
                  type="button"
                  className="motion-toggle"
                  aria-label={isPaused ? 'Play 3D stage motion' : 'Pause 3D stage motion'}
                  onClick={() => setIsPaused((p) => !p)}
                >
                  {isPaused ? <Play size={13} /> : <Pause size={13} />}
                  <span>{isPaused ? 'Play 3D motion' : 'Pause motion'}</span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={audience.key}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                >
                  <h1 className="hero-title hero-stagger" tabIndex={-1}>
                    {audience.heroTitleBefore}
                    <em className="serif-accent">{audience.heroTitleAccent}</em>
                  </h1>
                  <p className="hero-subtitle hero-stagger">{audience.heroSubtitle}</p>
                </motion.div>
              </AnimatePresence>

              <div className="hero-cta-row hero-stagger">
                <button type="button" className="btn btn-primary btn-lg" onClick={handleHeroPrimary}>
                  {audience.primaryCta} <ArrowUpRight size={18} />
                </button>
                <a href={audience.secondaryHref} className="btn btn-outline btn-lg">{audience.secondaryCta}</a>
              </div>

              {/* Dynamic Audience Lens Switcher (Framer Motion shared pill!) */}
              <div className="lens-bar hero-stagger" aria-label="Personalize view by audience">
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

              {/* Dynamic Proof Metrics */}
              <dl className="metrics-strip hero-stagger" aria-label="InteractUp national impact">
                {audience.metrics.map(([label, val]) => (
                  <div className="metric-item" key={label}>
                    <dt>{label}</dt>
                    <dd>{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* 4-AUDIENCE DEEP DIVE TABS */}
          <section className="section audience-section" id="audiences">
            <div className="container">
              <div className="section-head gs-reveal">
                <span className="eyebrow">Four Audiences · One Ecosystem</span>
                <h2>Built for everyone who <em className="serif-accent">speaks, teaches, hires,</em> or builds.</h2>
                <p className="section-desc">Switch lenses below—every track connects academic theory to real-world execution.</p>
              </div>

              <div className="tabs-shell gs-reveal">
                <div className="tablist" role="tablist" aria-label="InteractUp audience tracks">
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
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  >
                    <TiltCard className="panel-card" maxTilt={4}>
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
                          {audience.cardSecondaryHref ? (
                            <a href={audience.cardSecondaryHref} className="btn btn-ghost">{audience.cardSecondaryCta}</a>
                          ) : (
                            <button type="button" className="btn btn-ghost" onClick={() => setConnectRole(audience.key)}>
                              {audience.cardSecondaryCta}
                            </button>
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
                              {audience.trackSteps.map((s, i) => (
                                <span key={i}>{s}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* SIGNATURE 30-SECOND SPEAKER BOOTH */}
          <SpeakerBooth />

          {/* FLAGSHIP PROGRAMS BENTO */}
          <section className="section programs-section" id="programs">
            <div className="container">
              <div className="section-head gs-reveal">
                <span className="eyebrow">Signature Programs &amp; Competitions</span>
                <h2>Not just workshops. <em className="serif-accent">Real arenas to execute.</em></h2>
              </div>

              <div className="program-filters gs-reveal" role="group" aria-label="Filter programs">
                {FILTERS.map(([id, label]) => {
                  const active = programFilter === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`filter-chip ${active ? 'is-active' : ''}`}
                      aria-pressed={active}
                      onClick={() => setProgramFilter(id)}
                    >
                      {active && (
                        <motion.span
                          layoutId="programFilterBg"
                          className="filter-chip-bg"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        />
                      )}
                      <span className="rel-z">{label}</span>
                    </button>
                  );
                })}
              </div>

              <motion.div layout className="programs-grid gs-reveal">
                <AnimatePresence mode="popLayout">
                  {visiblePrograms.map((prog) => (
                    <motion.div
                      key={prog.id}
                      layout
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.28 }}
                      className={prog.wide ? 'span-2' : ''}
                    >
                      <TiltCard className="program-card" maxTilt={6}>
                        <div>
                          <div className="card-meta">
                            <span className={`pill pill-${prog.tone}`}>{prog.pill}</span>
                            <span className="mono-label">{prog.meta}</span>
                          </div>
                          <h3>{prog.title}</h3>
                          <p>{prog.desc}</p>
                        </div>
                        <div className="card-footer">
                          <span>{prog.tags}</span>
                          <button type="button" className="btn-link icon-inline" onClick={() => setConnectRole(prog.role)}>
                            {prog.cta} <ArrowUpRight size={14} />
                          </button>
                        </div>
                      </TiltCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* INTERACTIVE INDIA CAMPUS MAP */}
          <CampusMap onConnect={(r) => setConnectRole(r)} />

          {/* SCROLLYTELLING JOURNEY */}
          <section className="section journey-section" id="journey">
            <div className="container">
              <div className="section-head gs-reveal">
                <span className="eyebrow">How Growth Happens</span>
                <h2>From <em className="serif-accent">“I freeze on stage”</em> to leading a room.</h2>
              </div>

              <ol className="journey-timeline">
                {JOURNEY_STEPS.map((step) => (
                  <li key={step.num} className="timeline-step">
                    <span className="step-num">{step.num}</span>
                    <div className="step-body">
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="cta-band gs-reveal">
                <div>
                  <span className="eyebrow">Ready to Take the Mic?</span>
                  <h2>Bring InteractUp to your voice, campus, or brand.</h2>
                  <p>Whether you’re a student fighting stage fear, a dean upgrading placements, or a brand hunting bold Gen-Z builders—let’s talk.</p>
                </div>
                <div className="cta-band-actions">
                  <button type="button" className="btn btn-primary btn-lg" onClick={() => setConnectRole('student')}>Join Free Today</button>
                  <button type="button" className="btn btn-outline btn-lg" onClick={() => setConnectRole('brand')}>Partner With Us</button>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <div className="footer-brand">
              <span className="brand-text">Interact<span className="accent-text">Up</span></span>
              <p>
                Reimagined 3D digital identity for the InteractUp National Hackathon (Round 1). Original ecosystem inspiration:{' '}
                <a href="https://www.interactup.in" target="_blank" rel="noopener noreferrer">www.interactup.in</a>.
              </p>
            </div>
            <div className="footer-links">
              <div>
                <h4>Explore</h4>
                <ul>
                  <li><a href="#audiences">Audience Lenses</a></li>
                  <li><a href="#speaker-booth">30s Speaker Booth</a></li>
                  <li><a href="#programs">Flagship Programs</a></li>
                  <li><a href="#network">Campus Network</a></li>
                </ul>
              </div>
              <div>
                <h4>Get Involved</h4>
                <ul>
                  <li><button type="button" className="footer-link-btn" onClick={() => setConnectRole('student')}>Students &amp; Pros</button></li>
                  <li><button type="button" className="footer-link-btn" onClick={() => setConnectRole('college')}>Launch Chapter</button></li>
                  <li><button type="button" className="footer-link-btn" onClick={() => setConnectRole('brand')}>Brand Partnerships</button></li>
                  <li><button type="button" className="footer-link-btn" onClick={() => setConnectRole('community')}>Connect Circles</button></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="container footer-bottom">
            <span>© 2026 InteractUp Redesign Prototype · Built for InteractUp National Hackathon Round 1</span>
            <span className="mono-label">React · Three.js · GSAP · Framer Motion</span>
          </div>
        </footer>

        <ConnectModal openRole={connectRole} onClose={() => setConnectRole(null)} />
        <TourModal isOpen={tourOpen} onClose={() => setTourOpen(false)} />
      </div>
    </MotionConfig>
  );
}
