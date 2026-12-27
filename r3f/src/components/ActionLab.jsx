import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Compass, Linkedin, Briefcase, Eye, Building2, Package, BarChart3, Megaphone, Handshake } from 'lucide-react';
import {
  IU_LINKS,
  LINKEDIN_ACCOMPLISHMENTS,
  LIVE_PROJECTS,
  QUIZ_MATCHES,
  QUIZ_QUESTIONS
} from '../data/content.js';
import { CardSwap, GlareHover, MagicBentoCard, MiniPulseBars, SpotlightCard } from './reactbits/index.js';

const PROJ_ICONS = {
  mystery: Eye,
  asset: Building2,
  stock: Package,
  research: BarChart3,
  activation: Megaphone,
  corp: Handshake
};
const PROJ_ACCENTS = ['#FF4D5A', '#FF8A2B', '#18E0B4', '#8AB4FF', '#F4C46B', '#FF6B9D'];

export function LiveProjectsSection({ onConnect }) {
  return (
    <section className="section live-projects-section" id="live-projects">
      <div className="container">
        <div className="cardswap-section-grid">
          <div className="cardswap-copy">
            <span className="eyebrow">Live Projects &amp; Pan-India Audits</span>
            <h2>
              Real-world field execution <em className="serif-accent">across 45+ cities.</em>
            </h2>
            <p className="section-desc">
              Vetted multidisciplinary cohorts executing Mystery Audits, Fixed Asset Audits, Stock Audits, Youth Research, and Branded Competitions—click or let the 3D deck cycle.
            </p>
            <div className="audit-kpi-row">
              <MagicBentoCard accent="#FF4D5A" className="kpi-mini-card">
                <span className="mono-label">CITY FOOTPRINT</span>
                <strong>45+ Cities</strong>
                <MiniPulseBars color="#FF4D5A" bars={[45, 72, 60, 90, 78, 96]} />
              </MagicBentoCard>
              <MagicBentoCard accent="#18E0B4" className="kpi-mini-card">
                <span className="mono-label">ACTIVE TRACKS</span>
                <strong>6 Formats</strong>
                <MiniPulseBars color="#18E0B4" bars={[55, 85, 70, 62, 92, 84]} />
              </MagicBentoCard>
            </div>
            <div className="panel-actions">
              <button type="button" className="btn btn-primary" onClick={() => onConnect('brand')}>
                <Briefcase size={16} /> Commission an Audit
              </button>
              <a href={IU_LINKS.email} className="btn btn-outline">{IU_LINKS.emailText}</a>
            </div>
          </div>

          <CardSwap
            items={LIVE_PROJECTS}
            autoMs={3800}
            renderCard={(proj, isFront) => {
              const Icon = PROJ_ICONS[proj.id] || Briefcase;
              const idx = LIVE_PROJECTS.findIndex((p) => p.id === proj.id);
              const accent = PROJ_ACCENTS[idx % PROJ_ACCENTS.length];
              return (
                <GlareHover className={`swap-proj-card ${isFront ? 'is-active' : ''}`}>
                  <div className="swap-card-inner" style={{ '--swap-accent': accent }}>
                    <div className="swap-card-head">
                      <span className="rb-chroma-icon" style={{ '--chroma': accent }}><Icon size={20} /></span>
                      <span className="pill" style={{ background: `${accent}24`, color: accent }}>{proj.badge}</span>
                    </div>
                    <h3>{proj.title}</h3>
                    <p>{proj.desc}</p>
                    <div className="city-tags">
                      {proj.cities.map((city) => (
                        <span key={city} className="city-pill">{city}</span>
                      ))}
                    </div>
                    <div className="swap-card-foot">
                      <MiniPulseBars color={accent} bars={[35, 65, 50, 82, 74, 94, 68, 88]} />
                      <button type="button" className="btn-link icon-inline" onClick={(e) => { e.stopPropagation(); onConnect('brand'); }}>
                        Brief Scope <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </GlareHover>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}

export function ActionToolsSection() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const done = step >= QUIZ_QUESTIONS.length;
  const matchKey = answers[1] || 'speaking';
  const matchedCircles = QUIZ_MATCHES[matchKey] || QUIZ_MATCHES.speaking;

  const choose = (tag) => {
    setAnswers((a) => [...a, tag]);
    setStep((s) => s + 1);
  };
  const restartQuiz = () => {
    setAnswers([]);
    setStep(0);
  };

  const [winType, setWinType] = useState(LINKEDIN_ACCOMPLISHMENTS[0]);
  const [oneLiner, setOneLiner] = useState('');
  const [generated, setGenerated] = useState('');
  const [copied, setCopied] = useState(false);

  const generatePost = (e) => {
    e.preventDefault();
    const detail = oneLiner.trim() || 'Showed up even when I felt nervous about taking the mic.';
    const post = [
      `🚀 ${winType} with InteractUp!`,
      ``,
      `Today’s real lesson: ${detail}`,
      ``,
      `Across this 6,000+ member, 45+ campus community: you don’t have to be great to start — you just have to start to be great.`,
      ``,
      `#InteractUp #PublicSpeaking #YouthLeadership #PersonalBranding #BuildInPublic`
    ].join('\n');
    setGenerated(post);
    setCopied(false);
  };

  const copyPost = async () => {
    if (!generated) return;
    try {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  return (
    <section className="section tools-section" id="circle-quiz">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Actionable Community Tools</span>
          <h2>Find your circle. <em className="serif-accent">Publish your win.</em></h2>
        </div>

        <div className="tools-grid">
          <SpotlightCard className="tool-card glass-panel">
            <div className="tool-head">
              <span className="rb-chroma-icon" style={{ '--chroma': '#FF8A2B' }}><Compass size={20} /></span>
              <div>
                <span className="mono-label">3-STEP MATCHER</span>
                <h3>Find Your Perfect Circle</h3>
              </div>
            </div>

            {!done ? (
              <div>
                <div className="quiz-progress">
                  <motion.div className="quiz-progress-fill" animate={{ width: `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%` }} />
                </div>
                <p className="quiz-q">{QUIZ_QUESTIONS[step].q}</p>
                <div className="quiz-options">
                  {QUIZ_QUESTIONS[step].options.map((opt) => (
                    <button key={opt.tag} type="button" className="quiz-opt-btn" onClick={() => choose(opt.tag)}>
                      <span>{opt.label}</span>
                      <ArrowUpRight size={15} />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="quiz-result">
                <span className="pill pill-mint">Your Curated Ecosystems Match</span>
                <ul className="matched-list">
                  {matchedCircles.map((c) => (
                    <li key={c}><Check size={16} className="check-ico" /> <strong>{c}</strong></li>
                  ))}
                </ul>
                <div className="panel-actions">
                  <a href={IU_LINKS.whatsappGroup} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                    Join Official WhatsApp <ArrowUpRight size={14} />
                  </a>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={restartQuiz}>Restart Quiz</button>
                </div>
              </motion.div>
            )}
          </SpotlightCard>

          <SpotlightCard className="tool-card glass-panel" spotlightColor="rgba(24,224,180,0.22)">
            <div className="tool-head">
              <span className="rb-chroma-icon" style={{ '--chroma': '#18E0B4' }}><Linkedin size={20} /></span>
              <div>
                <span className="mono-label">PERSONAL BRANDING</span>
                <h3>Viral LinkedIn Post Builder</h3>
              </div>
            </div>

            <form onSubmit={generatePost} className="li-form">
              <div className="form-row">
                <label htmlFor="liWinSelect">Select Your Accomplishment</label>
                <select id="liWinSelect" value={winType} onChange={(e) => setWinType(e.target.value)}>
                  {LINKEDIN_ACCOMPLISHMENTS.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div className="form-row">
                <label htmlFor="liLine">Describe Your Win in 1 Sentence</label>
                <input id="liLine" type="text" value={oneLiner} onChange={(e) => setOneLiner(e.target.value)} placeholder="e.g. Spoke 30s without fillers at my first Connect Circle!" />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">Generate Post</button>
            </form>

            {generated && (
              <div className="li-preview">
                <pre>{generated}</pre>
                <button type="button" className="btn btn-outline btn-sm" onClick={copyPost}>
                  {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy Post</>}
                </button>
              </div>
            )}
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
