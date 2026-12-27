import { useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import * as THREE from 'three';
import { input } from './input';

gsap.registerPlugin(ScrollTrigger);

// Authored 3D chapters — each visibly shifts camera, sculpture placement & mood
export const CHAPTERS = [
  { id: 'hero', cam: [0, 0.35, 7.6], look: [1.0, 0.0, 0], objPos: [2.15, 0.05, 0], objRot: [0.1, -0.3, 0], objScale: 1.0, particles: 1.0 },
  { id: 'ecosystems', cam: [-2.8, 0.9, 6.8], look: [0.0, 0.1, 0], objPos: [-2.1, 0.15, -0.8], objRot: [0.35, 1.35, 0.12], objScale: 0.78, particles: 0.75 },
  { id: 'audits', cam: [2.2, 1.4, 7.2], look: [0.2, 0.0, 0], objPos: [2.6, -0.2, -1.2], objRot: [-0.25, 2.5, -0.18], objScale: 0.72, particles: 0.85 },
  { id: 'booth', cam: [0, 0.6, 5.4], look: [0.0, -0.1, 0], objPos: [0.0, 0.25, -2.4], objRot: [0.4, 3.6, 0.1], objScale: 0.92, particles: 0.95 },
  { id: 'arena', cam: [-1.6, 0.5, 8.2], look: [0.0, 0.0, 0], objPos: [2.4, 0.35, -1.8], objRot: [0.2, 4.9, 0.2], objScale: 0.68, particles: 0.55 },
  { id: 'close', cam: [0, 0.3, 7.0], look: [0.0, 0.0, 0], objPos: [0.0, 0.1, -1.2], objRot: [0.15, 6.28, 0], objScale: 0.95, particles: 1.0 }
];

// Shared mutable story state read directly inside useFrame (zero React re-renders per frame!)
export const story = {
  progress: 0,
  portrait: false,
  particles: 1.0,
  camera: { position: new THREE.Vector3(0, 0.35, 7.6), lookAt: new THREE.Vector3(1.0, 0.0, 0) },
  object: { position: new THREE.Vector3(2.15, 0.05, 0), rotation: new THREE.Euler(0.1, -0.3, 0), scale: 1.0 },
  accentHex: 0xff8a2b
};

export function useLenisScrollTrigger(triggerRef) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;
    let rafId = 0;

    if (!prefersReduced) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 });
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
      scrub: 0.6,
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

export default function ScrollStory({ accentHex = 0xff8a2b }) {
  const { camera } = useThree();

  useEffect(() => {
    story.accentHex = accentHex;
  }, [accentHex]);

  useFrame((_, delta) => {
    const damp = 1 - Math.exp(-3.4 * delta);
    const maxIdx = CHAPTERS.length - 1;
    const scaled = THREE.MathUtils.clamp(story.progress, 0, 1) * maxIdx;
    const i0 = Math.floor(scaled);
    const i1 = Math.min(maxIdx, i0 + 1);
    const f = scaled - i0;
    const ease = f * f * (3 - 2 * f);

    const a = CHAPTERS[i0];
    const b = CHAPTERS[i1];

    const portraitShift = story.portrait ? 0 : 1;
    const targetObjX = THREE.MathUtils.lerp(a.objPos[0], b.objPos[0], ease) * portraitShift;
    const targetObjY = THREE.MathUtils.lerp(a.objPos[1], b.objPos[1], ease) + (story.portrait ? 0.35 : 0);
    const targetObjZ = THREE.MathUtils.lerp(a.objPos[2], b.objPos[2], ease) - (story.portrait ? 1.4 : 0);

    story.object.position.set(targetObjX, targetObjY, targetObjZ);
    story.object.rotation.set(
      THREE.MathUtils.lerp(a.objRot[0], b.objRot[0], ease),
      THREE.MathUtils.lerp(a.objRot[1], b.objRot[1], ease),
      THREE.MathUtils.lerp(a.objRot[2], b.objRot[2], ease)
    );
    story.object.scale = THREE.MathUtils.lerp(a.objScale, b.objScale, ease) * (story.portrait ? 0.7 : 1);
    story.particles = THREE.MathUtils.lerp(a.particles, b.particles, ease);

    const camX = THREE.MathUtils.lerp(a.cam[0], b.cam[0], ease) + input.x * 0.45;
    const camY = THREE.MathUtils.lerp(a.cam[1], b.cam[1], ease) + input.y * 0.28;
    const camZ = THREE.MathUtils.lerp(a.cam[2], b.cam[2], ease) + (story.portrait ? 1.1 : 0);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, damp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, damp);

    const lookX = THREE.MathUtils.lerp(a.look[0], b.look[0], ease) * portraitShift;
    const lookY = THREE.MathUtils.lerp(a.look[1], b.look[1], ease);
    story.camera.lookAt.lerp(new THREE.Vector3(lookX, lookY, 0), damp);
    camera.lookAt(story.camera.lookAt);
  });

  return null;
}
