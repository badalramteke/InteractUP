import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { story } from '../components/3d/storyState.js';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll(triggerRef) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;
    let rafId = 0;

    if (!prefersReduced) {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.3 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t) => {
        lenis.raf(t);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    const st = ScrollTrigger.create({
      trigger: triggerRef?.current || document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        story.progress = self.progress;
      }
    });

    const onResize = () => {
      story.portrait = window.innerWidth < 960;
      ScrollTrigger.refresh();
    };
    onResize();
    window.addEventListener('resize', onResize);

    return () => {
      st.kill();
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [triggerRef]);
}
