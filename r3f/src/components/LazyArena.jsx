import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';

const StreakArenaR3F = lazy(() => import('./StreakArenaR3F.jsx'));

export default function LazyArena() {
  const ref = useRef(null);
  const [mount, setMount] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMount(true);
          io.disconnect();
        }
      },
      { rootMargin: '320px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} id="streak-arena-anchor">
      {mount ? (
        <Suspense fallback={
          <section className="section arena-section" id="streak-arena">
            <div className="container">
              <div className="arena-loading-card">Loading 3D Streak Arena…</div>
            </div>
          </section>
        }>
          <StreakArenaR3F />
        </Suspense>
      ) : (
        <section className="section arena-section" id="streak-arena">
          <div className="container">
            <div className="arena-loading-card">Scroll slightly closer to awaken the 3D Streak Arena</div>
          </div>
        </section>
      )}
    </div>
  );
}
