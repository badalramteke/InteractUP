import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, Square, Play, Sparkles, RotateCcw, RefreshCw } from 'lucide-react';
import { PROMPTS, SAMPLES } from '../data/content.js';

const FILLER_REGEX = /\b(um+|uh+|er+|ah+|like|basically|actually|literally|sort of|kind of|you know|totally|honestly)\b/gi;
const RING_CIRCUMFERENCE = 2 * Math.PI * 36;

export default function SpeakerBooth() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [sampleIdx, setSampleIdx] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isSampling, setIsSampling] = useState(false);
  const [remaining, setRemaining] = useState(30);
  const [status, setStatus] = useState('Ready. No mic needed — click “Run Sample Pitch” to see instant diagnostics.');
  const [result, setResult] = useState(null);
  const [waveHeights, setWaveHeights] = useState(() => Array.from({ length: 28 }, (_, i) => 18 + (i % 5) * 6));

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const waveRef = useRef(null);
  const elapsedRef = useRef(0);
  const latestTextRef = useRef('');

  useEffect(() => {
    latestTextRef.current = transcript;
  }, [transcript]);

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      clearInterval(waveRef.current);
      try { recognitionRef.current?.stop(); } catch {}
    };
  }, []);

  const scoreSpeech = (rawText, durationSec = 30) => {
    const clean = rawText.trim();
    if (!clean) {
      setStatus('Add a few words first — or click “Run Sample Pitch”.');
      return;
    }
    const words = clean.split(/\s+/).filter(Boolean);
    const totalWords = words.length;
    const effectiveSec = Math.max(8, durationSec);
    const wpm = Math.round((totalWords / effectiveSec) * 60);
    const matches = clean.match(FILLER_REGEX) || [];
    const fillers = matches.length;
    const fillerRatio = fillers / Math.max(1, totalWords);

    const pacePenalty = wpm >= 125 && wpm <= 165 ? 0 : Math.min(28, Math.round(Math.abs(wpm - 145) * 0.45));
    const fillerPenalty = Math.min(35, fillers * 6);
    const lengthPenalty = totalWords >= 45 ? 0 : Math.min(20, Math.round((45 - totalWords) * 0.5));
    const score = Math.max(38, Math.min(99, 98 - pacePenalty - fillerPenalty - lengthPenalty));

    let verdict = 'Warming Up';
    let tone = 'alert';
    let verdictHint = 'Great first rep — do one more';
    let nextDrill = 'Re-run the same prompt for 30 seconds at 140 WPM with zero rush. Consistency beats perfection!';
    if (score >= 85) {
      verdict = 'Stage Ready';
      tone = 'good';
      verdictHint = 'Confident rhythm & crisp voice';
      nextDrill = 'Challenge yourself in a live STRAT-X jury Q&A or host a peer Connect Circle!';
    } else if (score >= 68) {
      verdict = 'Rising Voice';
      tone = 'warn';
      verdictHint = 'Strong core, trim filler words';
      nextDrill = 'Try replacing each flagged filler word with a calm 1-second silent pause inside a Weekly Fluency Lab.';
    }

    setResult({
      clean,
      totalWords,
      wpm,
      fillers,
      fillerPct: Math.min(100, Math.round(fillerRatio * 600)),
      score,
      tone,
      verdict,
      verdictHint,
      nextDrill,
      wpmHint: wpm > 165 ? 'A little fast — add 1s pauses' : wpm < 125 ? 'Slightly slow — lift energy' : 'Ideal stage cadence!'
    });
    setStatus(`Scored ${totalWords} words in ~${effectiveSec}s · Clarity ${score}/100.`);
  };

  const stopWave = () => {
    clearInterval(waveRef.current);
    setWaveHeights(Array.from({ length: 28 }, (_, i) => 18 + (i % 5) * 6));
  };

  const startWave = () => {
    clearInterval(waveRef.current);
    waveRef.current = setInterval(() => {
      setWaveHeights(Array.from({ length: 28 }, () => 18 + Math.random() * 82));
    }, 105);
  };

  const stopMic = (shouldScore = true) => {
    setIsRecording(false);
    clearInterval(timerRef.current);
    stopWave();
    try { recognitionRef.current?.stop(); } catch {}
    if (shouldScore && latestTextRef.current.trim()) {
      scoreSpeech(latestTextRef.current, Math.max(10, elapsedRef.current));
    }
  };

  const toggleMic = () => {
    if (isRecording) {
      stopMic(true);
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setStatus('Browser mic transcription unavailable — running Sample Pitch demo instead.');
      runSample();
      return;
    }
    setTranscript('');
    elapsedRef.current = 0;
    setRemaining(30);
    setIsRecording(true);
    setStatus('Listening live… speak clearly for up to 30 seconds.');
    startWave();

    timerRef.current = setInterval(() => {
      elapsedRef.current += 1;
      const rem = Math.max(0, 30 - elapsedRef.current);
      setRemaining(rem);
      if (rem === 0) stopMic(true);
    }, 1000);

    const rec = new SR();
    rec.lang = 'en-IN';
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (e) => {
      const text = Array.from(e.results).map((r) => r[0].transcript).join(' ');
      setTranscript(text);
    };
    rec.onerror = () => {
      stopMic(false);
      setStatus('Mic permission declined or unavailable — click “Run Sample Pitch” to demo!');
    };
    recognitionRef.current = rec;
    try { rec.start(); } catch { stopMic(false); }
  };

  const runSample = () => {
    if (isRecording) stopMic(false);
    const text = SAMPLES[sampleIdx % SAMPLES.length];
    setSampleIdx((n) => n + 1);
    setTranscript(text);
    setRemaining(0);
    setIsSampling(true);
    setStatus('Analyzing sample pitch live…');
    startWave();
    setTimeout(() => {
      stopWave();
      setIsSampling(false);
      scoreSpeech(text, 30);
    }, 620);
  };

  const handleReset = () => {
    if (isRecording) stopMic(false);
    setTranscript('');
    setRemaining(30);
    setResult(null);
    setStatus('Ready. Speak live, type your pitch, or click “Run Sample Pitch”.');
  };

  const highlightedParts = useMemo(() => {
    if (!result?.clean) return null;
    const parts = [];
    const regex = new RegExp(FILLER_REGEX.source, 'gi');
    let last = 0;
    let m;
    while ((m = regex.exec(result.clean)) !== null) {
      if (m.index > last) parts.push({ text: result.clean.slice(last, m.index), filler: false });
      parts.push({ text: m[0], filler: true });
      last = m.index + m[0].length;
    }
    if (last < result.clean.length) parts.push({ text: result.clean.slice(last), filler: false });
    return parts;
  }, [result]);

  const dashOffset = result ? RING_CIRCUMFERENCE * (1 - result.score / 100) : RING_CIRCUMFERENCE;
  const ringColor = result?.tone === 'good' ? '#2CE5A7' : result?.tone === 'warn' ? '#FF8A2B' : '#FF4D5A';

  return (
    <section className="section booth-section" id="speaker-booth">
      <div className="container">
        <div className="section-head gs-reveal">
          <span className="eyebrow">Signature Interactive Experience</span>
          <h2>The 30-Second <em className="serif-accent">Speaker Booth</em></h2>
          <p className="section-desc">
            Inspired by InteractUp’s browser speaking lab—speak live with your mic, type a pitch, or run an instant sample to get real-time pacing, filler-word, and clarity feedback.
          </p>
        </div>

        <div className="booth-grid gs-reveal">
          <div className="booth-console">
            <div className="prompt-card">
              <div className="prompt-top">
                <span className="mono-label">PROMPT · JAM ROUND</span>
                <button
                  type="button"
                  className="btn-link icon-inline"
                  onClick={() => setPromptIdx((i) => (i + 1) % PROMPTS.length)}
                >
                  <RefreshCw size={14} /> New prompt
                </button>
              </div>
              <motion.p
                key={promptIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="prompt-text"
              >
                {PROMPTS[promptIdx]}
              </motion.p>
            </div>

            <div className="waveform-bar" aria-hidden="true">
              <div className="wave-bars">
                {waveHeights.map((h, i) => (
                  <motion.span
                    key={i}
                    className={`wave-bar ${h > 42 || isRecording || isSampling ? 'active' : ''}`}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.12, ease: 'easeOut' }}
                  />
                ))}
              </div>
              <div className="timer-display">
                <span className="mono-label">TIME</span>
                <strong>00:{String(remaining).padStart(2, '0')}</strong>
              </div>
            </div>

            <div className="booth-controls">
              <button type="button" className="btn btn-primary" onClick={toggleMic}>
                {isRecording ? <Square size={16} /> : <Mic size={16} />}
                <span>{isRecording ? 'Stop & Score' : 'Start Live Mic'}</span>
              </button>
              <button type="button" className="btn btn-outline" onClick={runSample}>
                <Play size={15} /> Run Sample Pitch
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => scoreSpeech(transcript, 30)}>
                <Sparkles size={15} /> Analyze Text
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset} aria-label="Reset booth">
                <RotateCcw size={15} /> Reset
              </button>
            </div>

            <label htmlFor="transcriptInput" className="field-label">Live Transcript / Paste Your Pitch (30–60 seconds)</label>
            <textarea
              id="transcriptInput"
              rows={4}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Click 'Start Live Mic' to speak aloud, click 'Run Sample Pitch' for an instant demo, or type your own 30-second pitch here..."
            />
            <p className="booth-status" role="status" aria-live="polite">{status}</p>
          </div>

          <div className="booth-scorecard" aria-label="Speech diagnostic scorecard">
            <div className="score-header">
              <div>
                <span className="mono-label">INTERACTUP SCORECARD</span>
                <h3>Stage Confidence Snapshot</h3>
              </div>
              <div className="score-svg-wrap">
                <svg width="86" height="86" viewBox="0 0 86 86" className="score-ring-svg" aria-hidden="true">
                  <circle cx="43" cy="43" r="36" fill="none" stroke="rgba(247,243,234,0.12)" strokeWidth="6" />
                  <motion.circle
                    cx="43"
                    cy="43"
                    r="36"
                    fill="none"
                    stroke={result ? ringColor : 'rgba(247,243,234,0.22)'}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    animate={{ strokeDashoffset: dashOffset }}
                    transition={{ type: 'spring', stiffness: 70, damping: 16 }}
                    transform="rotate(-90 43 43)"
                  />
                </svg>
                <div className="score-ring-center">
                  <span className="score-number">{result ? result.score : '--'}</span>
                  <span className="score-denom">/100</span>
                </div>
              </div>
            </div>

            <div className="gauge-grid">
              <div className="gauge-box">
                <span className="gauge-label">Pace (WPM)</span>
                <strong className="gauge-value">{result ? `${result.wpm} WPM` : '—'}</strong>
                <div className="meter-track" aria-hidden="true">
                  <motion.div
                    className="meter-fill"
                    animate={{ width: result ? `${Math.min(100, Math.round((result.wpm / 220) * 100))}%` : '0%' }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    style={{ background: result && result.wpm >= 125 && result.wpm <= 165 ? 'var(--mint)' : 'var(--amber)' }}
                  />
                </div>
                <span className="gauge-hint">{result ? result.wpmHint : 'Sweet spot: 130–160 WPM'}</span>
              </div>
              <div className="gauge-box">
                <span className="gauge-label">Filler Words</span>
                <strong className="gauge-value">{result ? result.fillers : '—'}</strong>
                <div className="meter-track" aria-hidden="true">
                  <motion.div
                    className="meter-fill meter-coral"
                    animate={{ width: result ? `${result.fillerPct}%` : '0%' }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                  />
                </div>
                <span className="gauge-hint">
                  {result ? (result.fillers === 0 ? 'Zero fillers — crisp!' : `${result.fillers} flagged in X-ray below`) : 'Detects um, uh, like, basically…'}
                </span>
              </div>
              <div className="gauge-box">
                <span className="gauge-label">Word Count</span>
                <strong className="gauge-value">{result ? `${result.totalWords} words` : '—'}</strong>
                <span className="gauge-hint">Ideal 30s pitch: 65–85 words</span>
              </div>
              <div className="gauge-box">
                <span className="gauge-label">Power Verdict</span>
                <strong
                  className="gauge-value verdict-text"
                  style={{ color: result ? ringColor : 'var(--amber)' }}
                >
                  {result ? result.verdict : 'Waiting'}
                </strong>
                <span className="gauge-hint">{result ? result.verdictHint : 'Run a pitch to score'}</span>
              </div>
            </div>

            <div className="highlight-box">
              <span className="mono-label">FILLER-WORD X-RAY</span>
              <p className="highlighted-transcript">
                {highlightedParts
                  ? highlightedParts.map((part, i) =>
                      part.filler ? <mark key={i} className="filler-tag">{part.text}</mark> : <span key={i}>{part.text}</span>
                    )
                  : 'Filler words you use will be flagged here so you can swap them for confident pauses.'}
              </p>
            </div>

            <div className="next-drill">
              <div className="next-drill-row">
                <div>
                  <span className="mono-label">RECOMMENDED NEXT DRILL</span>
                  <p>
                    {result
                      ? result.nextDrill
                      : 'Join a weekly InteractUp Connect Circle for live peer feedback on pacing, pauses, and storytelling hooks.'}
                  </p>
                </div>
                {result && (
                  <a
                    className="btn btn-outline btn-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`https://wa.me/?text=${encodeURIComponent(`I just scored ${result.score}/100 (${result.wpm} WPM, ${result.fillers} fillers) in the InteractUp 30-Second Speaker Booth! Try it: https://interactup-open-stage.pages.dev/#speaker-booth`)}`}
                  >
                    Share on WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
