import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Compass, Linkedin, Briefcase } from 'lucide-react';
import {
  IU_LINKS,
  LINKEDIN_ACCOMPLISHMENTS,
  LIVE_PROJECTS,
  QUIZ_MATCHES,
  QUIZ_QUESTIONS
} from '../data/content.js';
import { SpotlightCard } from './reactbits/index.js';

export function LiveProjectsSection({ onConnect }) {
  const [selectedId, setSelectedId] = useState(LIVE_PROJECTS[0].id);
  const current = LIVE_PROJECTS.find((p) => p.id === selectedId) || LIVE_PROJECTS[0];

  return (
    <section className="section live-projects-section" id="live-projects">
      <div className="container">
        <div className="section-head gs-reveal">
          <span className="eyebrow">Live Projects &amp; Pan-India Execution</span>
          <h2>
            Hands-on audits &amp; research <em className="serif-accent">beyond textbooks.</em>
          </h2>
          <p className="section-desc">
            Vetted multidisciplinary cohorts across 45+ Indian cities executing real corporate audits, surveys, and campus activations.
          </p>
        </div>

        <div className="projects-split gs-reveal">
          <div className="projects-list" role="listbox" aria-label="Live project tracks">
            {LIVE_PROJECTS.map((proj) => {
              const active = proj.id === selectedId;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`proj-select-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setSelectedId(proj.id)}
                >
                  <span className="mono-label">{proj.badge.split('•')[0]}</span>
                  <strong>{proj.title}</strong>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
            >
              <SpotlightCard className="proj-detail-card" spotlightColor="rgba(255,77,90,0.22)">
                <span className="pill pill-coral">{current.badge}</span>
                <h3>{current.title}</h3>
                <p>{current.desc}</p>
                <div className="city-tags">
                  {current.cities.map((city) => (
                    <span key={city} className="city-pill">{city}</span>
                  ))}
                </div>
                <div className="panel-actions">
                  <button type="button" className="btn btn-primary" onClick={() => onConnect('brand')}>
                    <Briefcase size={16} /> Commission This Track
                  </button>
                  <a href={IU_LINKS.email} className="btn btn-outline">
                    Email {IU_LINKS.emailText}
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function ActionToolsSection() {
  // 1. Find Your Perfect Circle Quiz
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

  // 2. Viral LinkedIn Post Builder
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
      `What surprised me most across this 6,000+ member, 45+ campus community? You don’t have to be great to start — you just have to start to be great.`,
      ``,
      `Grateful for honest peer feedback, low-ego Connect Circles, and real execution over passive slides.`,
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
        <div className="section-head gs-reveal">
          <span className="eyebrow">Actionable Community Tools</span>
          <h2>Find your circle. <em className="serif-accent">Publish your win.</em></h2>
          <p className="section-desc">Interactive utilities adapted directly from interactup.in—built to move you from scrolling to action in under a minute.</p>
        </div>

        <div className="tools-grid gs-reveal">
          {/* Quiz Card */}
          <SpotlightCard className="tool-card">
            <div className="tool-head">
              <Compass size={20} className="accent-amber" />
              <div>
                <span className="mono-label">3-STEP MATCHER</span>
                <h3>Find Your Perfect Circle</h3>
              </div>
            </div>

            {!done ? (
              <div>
                <div className="quiz-progress">
                  <motion.div
                    className="quiz-progress-fill"
                    animate={{ width: `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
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

          {/* LinkedIn Builder Card */}
          <SpotlightCard className="tool-card" spotlightColor="rgba(24,224,180,0.2)">
            <div className="tool-head">
              <Linkedin size={20} className="accent-mint" />
              <div>
                <span className="mono-label">PERSONAL BRANDING</span>
                <h3>Viral LinkedIn Post Builder</h3>
              </div>
            </div>

            <form onSubmit={generatePost} className="li-form">
              <div className="form-row">
                <label htmlFor="liWinSelect">Select Your Accomplishment</label>
                <select id="liWinSelect" value={winType} onChange={(e) => setWinType(e.target.value)}>
                  {LINKEDIN_ACCOMPLISHMENTS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <label htmlFor="liLine">Describe Your Win in 1 Sentence</label>
                <input
                  id="liLine"
                  type="text"
                  value={oneLiner}
                  onChange={(e) => setOneLiner(e.target.value)}
                  placeholder="e.g. Spoke for 30s without fillers during my first Connect Circle!"
                />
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
