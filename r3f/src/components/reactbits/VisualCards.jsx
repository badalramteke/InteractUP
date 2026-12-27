import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* React Bits — GlareHover (diagonal specular light sweep) */
export function GlareHover({ children, className = '' }) {
  return (
    <div className={`rb-glare ${className}`}>
      {children}
      <span className="rb-glare-sweep" aria-hidden="true" />
    </div>
  );
}

/* React Bits — ChromaCard (luminous color-accent card with animated border + icon header) */
export function ChromaCard({ icon: Icon, accent = '#FF8A2B', badge, title, desc, meta, onClick, className = '' }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--cx', `${e.clientX - r.left}px`);
    el.style.setProperty('--cy', `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      ref={ref}
      className={`rb-chroma-card ${className}`}
      style={{ '--chroma': accent }}
      onPointerMove={onMove}
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      onClick={onClick}
    >
      <span className="rb-chroma-spot" aria-hidden="true" />
      <span className="rb-chroma-border" aria-hidden="true" />
      <div className="rb-chroma-body">
        <div className="rb-chroma-top">
          <span className="rb-chroma-icon" aria-hidden="true">
            {Icon ? <Icon size={20} /> : null}
          </span>
          {badge && <span className="rb-chroma-badge">{badge}</span>}
        </div>
        <h3>{title}</h3>
        <p>{desc}</p>
        {meta && (
          <div className="rb-chroma-meta">
            <span>{meta}</span>
            <span className="rb-chroma-dot" aria-hidden="true" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* React Bits — MagicBentoCard (animated glowing edge beam + visual mini slot) */
export function MagicBentoCard({ children, accent = '#FF8A2B', className = '' }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--bx', `${e.clientX - r.left}px`);
    el.style.setProperty('--by', `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} className={`rb-magic-bento ${className}`} style={{ '--bento-accent': accent }} onPointerMove={onMove}>
      <span className="rb-magic-glow" aria-hidden="true" />
      <div className="rb-magic-content">{children}</div>
    </div>
  );
}

/* React Bits — CardSwap (3D stacked auto-cycling deck with drag/click swap) */
export function CardSwap({ items, autoMs = 4200, renderCard }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const id = setInterval(() => setIdx((n) => (n + 1) % items.length), autoMs);
    return () => clearInterval(id);
  }, [paused, items.length, autoMs]);

  const prev = () => setIdx((n) => (n - 1 + items.length) % items.length);
  const next = () => setIdx((n) => (n + 1) % items.length);

  return (
    <div
      className="rb-cardswap-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="rb-cardswap-stage">
        {items.map((item, i) => {
          const offset = (i - idx + items.length) % items.length;
          if (offset > 3) return null;
          const isFront = offset === 0;
          return (
            <motion.div
              key={item.id}
              className={`rb-cardswap-slot ${isFront ? 'is-front' : ''}`}
              initial={false}
              animate={{
                y: offset * -18,
                x: offset * 14,
                scale: 1 - offset * 0.055,
                rotateZ: offset * 1.6,
                opacity: 1 - offset * 0.22,
                zIndex: items.length - offset
              }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              onClick={() => !isFront && setIdx(i)}
            >
              {renderCard(item, isFront)}
            </motion.div>
          );
        })}
      </div>

      <div className="rb-cardswap-controls">
        <button type="button" className="swap-nav-btn" onClick={prev} aria-label="Previous project card">
          <ChevronLeft size={18} />
        </button>
        <div className="swap-dots" role="tablist" aria-label="Select live project card">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              aria-label={item.title}
              className={`swap-dot ${i === idx ? 'is-active' : ''}`}
              onClick={() => setIdx(i)}
            />
          ))}
        </div>
        <button type="button" className="swap-nav-btn" onClick={next} aria-label="Next project card">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

/* React Bits — ScrollStack (sticky depth-stacking cards driven by scroll) */
function StackCard({ item, index, total, progress }) {
  const start = Math.max(0, (index - 1) / total);
  const end = 1;
  const targetScale = 1 - (total - 1 - index) * 0.032;
  const scale = useTransform(progress, [start, end], [1, targetScale]);
  return (
    <div className="rb-stack-slot" style={{ top: `${96 + index * 20}px` }}>
      <motion.div className="rb-stack-card" style={{ scale, '--stack-accent': item.accent || '#FF8A2B' }}>
        <div className="rb-stack-left">
          <span className="rb-stack-num">{item.n}</span>
          <div>
            <span className="mono-label">{item.k}</span>
            <h3>{item.t}</h3>
          </div>
        </div>
        <div className="rb-stack-right">
          <p>{item.d}</p>
          <span className="rb-stack-chip">{item.metric || 'Official Chapter Perk'}</span>
        </div>
      </motion.div>
    </div>
  );
}

export function ScrollStack({ items }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });
  return (
    <div ref={containerRef} className="rb-stack-container">
      {items.map((item, i) => (
        <StackCard key={item.n} item={item} index={i} total={items.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}

/* React Bits — AnimatedList (spring staggered feed with hover selection) */
export function AnimatedList({ items, renderItem }) {
  const [active, setActive] = useState(0);
  return (
    <div className="rb-anim-list">
      {items.map((item, i) => (
        <motion.div
          key={item.title || i}
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={`rb-anim-item ${active === i ? 'is-active' : ''}`}
          onMouseEnter={() => setActive(i)}
        >
          {renderItem(item, active === i)}
        </motion.div>
      ))}
    </div>
  );
}

/* Visual Mini Bar Chart Graphic (so cards feel alive, never wall-of-text!) */
export function MiniPulseBars({ color = '#FF8A2B', bars = [42, 68, 54, 86, 72, 95, 64, 80] }) {
  return (
    <div className="mini-pulse-bars" aria-hidden="true">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="mini-bar"
          style={{ background: i % 3 === 0 ? '#18E0B4' : color }}
          initial={{ scaleY: 0.25 }}
          whileInView={{ scaleY: h / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}
