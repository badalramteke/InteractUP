import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/* React Bits — ClickSpark (global spark burst on click) */
export function ClickSpark({ children, sparkColor = '#FF8A2B', sparkCount = 10, sparkRadius = 26 }) {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const resize = () => {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    const ctx = c.getContext('2d');
    const draw = (now) => {
      ctx.clearRect(0, 0, c.width, c.height);
      sparksRef.current = sparksRef.current.filter((s) => now - s.t < 460);
      sparksRef.current.forEach((s) => {
        const p = (now - s.t) / 460;
        const ease = 1 - Math.pow(1 - p, 2);
        const dist = ease * sparkRadius;
        const len = (1 - ease) * 9;
        ctx.strokeStyle = sparkColor;
        ctx.globalAlpha = 1 - p;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.x + Math.cos(s.a) * dist, s.y + Math.sin(s.a) * dist);
        ctx.lineTo(s.x + Math.cos(s.a) * (dist + len), s.y + Math.sin(s.a) * (dist + len));
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [sparkColor, sparkRadius]);

  const handleClick = useCallback((e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const now = performance.now();
    for (let i = 0; i < sparkCount; i++) {
      sparksRef.current.push({
        x: e.clientX,
        y: e.clientY,
        a: (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.25,
        t: now
      });
    }
  }, [sparkCount]);

  return (
    <div onClick={handleClick} className="rb-spark-root">
      <canvas ref={canvasRef} className="rb-spark-canvas" aria-hidden="true" />
      {children}
    </div>
  );
}

/* React Bits — Magnet */
export function Magnet({ children, strength = 0.28, padding = 40, className = '' }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const handleMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    if (Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding) {
      setOffset({ x: dx * strength, y: dy * strength });
    }
  };
  return (
    <span
      ref={ref}
      className={`rb-magnet ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      style={{
        display: 'inline-block',
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? 'transform 0.4s cubic-bezier(0.22,1,0.36,1)' : 'transform 0.08s linear'
      }}
    >
      {children}
    </span>
  );
}

/* React Bits — SpotlightCard */
export function SpotlightCard({ children, className = '', spotlightColor = 'rgba(255, 138, 43, 0.2)', ...rest }) {
  const ref = useRef(null);
  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - r.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - r.top}px`);
    el.style.setProperty('--spot-color', spotlightColor);
  };
  return (
    <div ref={ref} className={`rb-spotlight ${className}`} onPointerMove={handleMove} {...rest}>
      <span className="rb-spotlight-glow" aria-hidden="true" />
      <div className="rb-spotlight-inner">{children}</div>
    </div>
  );
}

/* React Bits — TiltedCard */
export function TiltedCard({ children, className = '', maxTilt = 7, spotlightColor = 'rgba(255,138,43,0.18)', ...rest }) {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 220, damping: 24, mass: 0.45 });
  const sy = useSpring(my, { stiffness: 220, damping: 24, mass: 0.45 });
  const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt]);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px);
    my.set(py);
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.setProperty('--spot-color', spotlightColor);
  };
  return (
    <motion.div
      ref={ref}
      className={`tilt-card ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={onMove}
      onPointerLeave={() => { mx.set(0.5); my.set(0.5); }}
      {...rest}
    >
      <span className="tilt-sheen" aria-hidden="true" />
      {children}
    </motion.div>
  );
}

/* React Bits — StarBorder */
export function StarBorder({ children, className = '', color = '#FF8A2B', as = 'div', ...rest }) {
  const Tag = as;
  return (
    <Tag className={`rb-star-border ${className}`} style={{ '--star-color': color }} {...rest}>
      <span className="rb-star-orbit" aria-hidden="true" />
      <span className="rb-star-inner">{children}</span>
    </Tag>
  );
}

/* React Bits — Floating Dock */
function DockItem({ item, mouseX }) {
  const ref = useRef(null);
  const dist = useTransform(mouseX, (val) => {
    const b = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - b.x - b.width / 2;
  });
  const widthSync = useTransform(dist, [-130, 0, 130], [42, 62, 42]);
  const width = useSpring(widthSync, { stiffness: 260, damping: 18, mass: 0.12 });
  const Icon = item.icon;
  return (
    <motion.button
      ref={ref}
      type="button"
      style={{ width, height: width }}
      className="rb-dock-item"
      onClick={item.onClick}
      aria-label={item.label}
      title={item.label}
    >
      <Icon size={18} />
      <span className="rb-dock-tooltip">{item.label}</span>
    </motion.button>
  );
}

export function Dock({ items }) {
  const mouseX = useMotionValue(Infinity);
  return (
    <nav
      className="rb-dock-wrap"
      aria-label="Quick navigation dock"
      onPointerMove={(e) => mouseX.set(e.clientX)}
      onPointerLeave={() => mouseX.set(Infinity)}
    >
      <div className="rb-dock">
        {items.map((item) => (
          <DockItem key={item.label} item={item} mouseX={mouseX} />
        ))}
      </div>
    </nav>
  );
}
