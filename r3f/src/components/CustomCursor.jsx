import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const rx = useSpring(mx, { stiffness: 320, damping: 28, mass: 0.35 });
  const ry = useSpring(my, { stiffness: 320, damping: 28, mass: 0.35 });

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const move = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);
      const t = e.target;
      setHovered(Boolean(t?.closest?.('a, button, input, select, textarea, [role="button"]')));
    };
    const leave = () => setVisible(false);

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, [mx, my]);

  if (!visible) return null;

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <motion.div className="cursor-dot" style={{ x: mx, y: my }} />
      <motion.div
        className={`cursor-ring ${hovered ? 'is-hovered' : ''}`}
        style={{ x: rx, y: ry }}
      />
    </div>
  );
}
