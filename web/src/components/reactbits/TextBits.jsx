import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity
} from 'framer-motion';

/* React Bits — SplitText */
export function SplitText({ text, className = '', delay = 0, stagger = 0.045, mode = 'words' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const parts = mode === 'chars' ? text.split('') : text.split(' ');
  return (
    <span ref={ref} className={`rb-split ${className}`} aria-label={text}>
      {parts.map((part, i) => (
        <span key={i} className="rb-split-clip" aria-hidden="true">
          <motion.span
            className="rb-split-item"
            initial={{ y: '108%', opacity: 0 }}
            animate={inView ? { y: '0%', opacity: 1 } : {}}
            transition={{ duration: 0.58, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
          >
            {part}
            {mode === 'words' && i < parts.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* React Bits — BlurText */
export function BlurText({ text, className = '', delay = 0.08 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const words = text.split(' ');
  return (
    <span ref={ref} className={`rb-blur ${className}`}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="rb-blur-word"
          initial={{ filter: 'blur(10px)', opacity: 0, y: 12 }}
          animate={inView ? { filter: 'blur(0px)', opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: delay + i * 0.032, ease: [0.22, 1, 0.36, 1] }}
        >
          {w}&nbsp;
        </motion.span>
      ))}
    </span>
  );
}

/* React Bits — DecryptedText */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#•/+';
export function DecryptedText({ text, className = '', speed = 32, trigger = true }) {
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    if (!trigger) return;
    let iter = 0;
    const id = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || ch === '·' || ch === '—') return ch;
            if (idx < iter) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
      iter += 0.65;
      if (iter >= text.length) {
        setDisplay(text);
        clearInterval(id);
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, trigger]);
  return <span className={`rb-decrypt ${className}`}>{display}</span>;
}

/* React Bits — ShinyText */
export function ShinyText({ children, className = '' }) {
  return <span className={`rb-shiny ${className}`}>{children}</span>;
}

/* React Bits — RotatingText */
export function RotatingText({ words, interval = 2500, className = '' }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className={`rb-rotating ${className}`} aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[idx]}
          initial={{ y: '85%', opacity: 0, filter: 'blur(4px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-85%', opacity: 0, filter: 'blur(4px)' }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="rb-rotating-item"
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* React Bits — CountUp */
export function CountUp({ to, suffix = '', prefix = '', duration = 1.6, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {val.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

/* React Bits — ScrollVelocity */
export function ScrollVelocity({ items, baseVelocity = 38, className = '' }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 320 });
  const velocityFactor = useTransform(smoothVelocity, [-1200, 0, 1200], [-3.2, 0, 3.2]);
  const dirRef = useRef(1);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    let move = dirRef.current * baseVelocity * dt;
    const vf = velocityFactor.get();
    if (Math.abs(vf) > 0.05) {
      dirRef.current = vf < 0 ? -1 : 1;
      move += vf * baseVelocity * dt * 0.85;
    }
    let next = baseX.get() + move;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const doubled = [...items, ...items];

  return (
    <div className={`rb-velocity-wrap ${className}`} aria-hidden="true">
      <motion.div className="rb-velocity-track" style={{ x }}>
        {doubled.map((item, idx) => (
          <span key={idx} className="rb-velocity-item">
            {item}
            <span className="rb-velocity-sep">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* React Bits — CircularText */
export function CircularText({ text, size = 128, className = '' }) {
  const chars = text.split('');
  return (
    <div className={`rb-circular ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <div className="rb-circular-ring">
        {chars.map((ch, i) => (
          <span
            key={i}
            style={{
              transform: `rotate(${(i / chars.length) * 360}deg) translateY(-${size / 2 - 12}px)`
            }}
          >
            {ch}
          </span>
        ))}
      </div>
      <div className="rb-circular-dot" />
    </div>
  );
}
