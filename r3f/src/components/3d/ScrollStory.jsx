import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { input } from './input';
import { story } from './storyState.js';

export const CHAPTERS = [
  { id: 'hero', cam: [0, 0.35, 7.6], look: [1.0, 0.0, 0], objPos: [2.15, 0.05, 0], objRot: [0.1, -0.3, 0], objScale: 1.0, particles: 1.0 },
  { id: 'ecosystems', cam: [-2.8, 0.9, 6.8], look: [0.0, 0.1, 0], objPos: [-2.1, 0.15, -0.8], objRot: [0.35, 1.35, 0.12], objScale: 0.78, particles: 0.75 },
  { id: 'audits', cam: [2.2, 1.4, 7.2], look: [0.2, 0.0, 0], objPos: [2.6, -0.2, -1.2], objRot: [-0.25, 2.5, -0.18], objScale: 0.72, particles: 0.85 },
  { id: 'booth', cam: [0, 0.6, 5.4], look: [0.0, -0.1, 0], objPos: [0.0, 0.25, -2.4], objRot: [0.4, 3.6, 0.1], objScale: 0.92, particles: 0.95 },
  { id: 'arena', cam: [-1.6, 0.5, 8.2], look: [0.0, 0.0, 0], objPos: [2.4, 0.35, -1.8], objRot: [0.2, 4.9, 0.2], objScale: 0.68, particles: 0.55 },
  { id: 'close', cam: [0, 0.3, 7.0], look: [0.0, 0.0, 0], objPos: [0.0, 0.1, -1.2], objRot: [0.15, 6.28, 0], objScale: 0.95, particles: 1.0 }
];

export default function ScrollStory({ accentHex = 0xff8a2b }) {
  const { camera } = useThree();
  const lookRef = useRef(new THREE.Vector3(1.0, 0.0, 0));
  const lookGoal = useRef(new THREE.Vector3());

  useEffect(() => {
    story.accentHex = accentHex;
  }, [accentHex]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-3.4 * dt);
    const maxIdx = CHAPTERS.length - 1;
    const scaled = THREE.MathUtils.clamp(story.progress, 0, 1) * maxIdx;
    const i0 = Math.floor(scaled);
    const i1 = Math.min(maxIdx, i0 + 1);
    const f = scaled - i0;
    const ease = f * f * (3 - 2 * f);

    const a = CHAPTERS[i0];
    const b = CHAPTERS[i1];
    const portraitShift = story.portrait ? 0 : 1;

    story.object.position.x = THREE.MathUtils.lerp(a.objPos[0], b.objPos[0], ease) * portraitShift;
    story.object.position.y = THREE.MathUtils.lerp(a.objPos[1], b.objPos[1], ease) + (story.portrait ? 0.35 : 0);
    story.object.position.z = THREE.MathUtils.lerp(a.objPos[2], b.objPos[2], ease) - (story.portrait ? 1.4 : 0);
    story.object.rotation.x = THREE.MathUtils.lerp(a.objRot[0], b.objRot[0], ease);
    story.object.rotation.y = THREE.MathUtils.lerp(a.objRot[1], b.objRot[1], ease);
    story.object.rotation.z = THREE.MathUtils.lerp(a.objRot[2], b.objRot[2], ease);
    story.object.scale = THREE.MathUtils.lerp(a.objScale, b.objScale, ease) * (story.portrait ? 0.7 : 1);
    story.particles = THREE.MathUtils.lerp(a.particles, b.particles, ease);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, THREE.MathUtils.lerp(a.cam[0], b.cam[0], ease) + input.x * 0.45, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, THREE.MathUtils.lerp(a.cam[1], b.cam[1], ease) + input.y * 0.28, damp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, THREE.MathUtils.lerp(a.cam[2], b.cam[2], ease) + (story.portrait ? 1.1 : 0), damp);

    lookGoal.current.set(
      THREE.MathUtils.lerp(a.look[0], b.look[0], ease) * portraitShift,
      THREE.MathUtils.lerp(a.look[1], b.look[1], ease),
      0
    );
    lookRef.current.lerp(lookGoal.current, damp);
    camera.lookAt(lookRef.current);
  });

  return null;
}
