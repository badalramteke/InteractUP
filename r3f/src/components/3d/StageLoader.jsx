import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StageLoader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 680;
    const onFail = () => {
      setPct(100);
      setDone(true);
    };
    window.addEventListener('scene:failed', onFail);

    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setPct(Math.round((1 - Math.pow(1 - p, 2)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 140);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scene:failed', onFail);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="stage-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-4%' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="loader-inner">
            <span className="mono-label">INITIALIZING 3D OPEN STAGE</span>
            <strong className="loader-count">{pct}%</strong>
            <div className="loader-bar">
              <div className="loader-bar-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
