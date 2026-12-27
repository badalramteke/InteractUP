import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { story } from './storyState.js';
import { input } from './input';

export default function InteractUpSculpture({ isPaused = false, pulseSignal = 0 }) {
  const rootRef = useRef(null);
  const coreRef = useRef(null);
  const knotRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);
  const ringCRef = useRef(null);
  const eqRef = useRef(null);
  const beaconGroupRef = useRef(null);
  const burstRef = useRef(0);
  const timeRef = useRef(0);
  const targetColor = useMemo(() => new THREE.Color(0xff8a2b), []);

  useEffect(() => {
    burstRef.current = 1.0;
  }, [pulseSignal]);

  // Shared PBR Materials — MeshPhysicalMaterial with clearcoat & iridescence (no metalness:1 + transmission!)
  const mats = useMemo(() => {
    const core = new THREE.MeshPhysicalMaterial({
      color: '#1b1d26',
      metalness: 0.95,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      iridescence: 0.85,
      iridescenceIOR: 1.35,
      emissive: '#ff8a2b',
      emissiveIntensity: 0.12,
      envMapIntensity: 1.6
    });
    const knot = new THREE.MeshPhysicalMaterial({
      color: '#e9c39b',
      metalness: 1,
      roughness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      iridescence: 0.65,
      iridescenceIOR: 1.3,
      envMapIntensity: 1.8
    });
    const ringWarm = new THREE.MeshPhysicalMaterial({
      color: '#ff8a2b',
      metalness: 0.85,
      roughness: 0.18,
      emissive: '#ff8a2b',
      emissiveIntensity: 0.55,
      clearcoat: 1
    });
    const ringTeal = new THREE.MeshPhysicalMaterial({
      color: '#18e0b4',
      metalness: 0.8,
      roughness: 0.2,
      emissive: '#18e0b4',
      emissiveIntensity: 0.42
    });
    const ringIvory = new THREE.MeshPhysicalMaterial({
      color: '#f7f3ea',
      metalness: 0.9,
      roughness: 0.12,
      transparent: true,
      opacity: 0.55
    });
    const eqWarm = new THREE.MeshPhysicalMaterial({
      color: '#ff8a2b',
      emissive: '#ff8a2b',
      emissiveIntensity: 0.65,
      metalness: 0.7,
      roughness: 0.22
    });
    const eqTeal = new THREE.MeshPhysicalMaterial({
      color: '#18e0b4',
      emissive: '#18e0b4',
      emissiveIntensity: 0.65,
      metalness: 0.7,
      roughness: 0.22
    });
    return { core, knot, ringWarm, ringTeal, ringIvory, eqWarm, eqTeal };
  }, []);

  const geos = useMemo(() => ({
    core: new THREE.IcosahedronGeometry(0.92, 4),
    knot: new THREE.TorusKnotGeometry(1.24, 0.095, 160, 24, 2, 3),
    ringA: new THREE.TorusGeometry(2.05, 0.018, 16, 128),
    ringB: new THREE.TorusGeometry(2.48, 0.013, 16, 128),
    ringC: new THREE.TorusGeometry(2.92, 0.009, 16, 128),
    bar: new THREE.BoxGeometry(0.065, 1, 0.065),
    beacon: new THREE.OctahedronGeometry(0.07, 0)
  }), []);

  const eqMeta = useMemo(
    () => Array.from({ length: 32 }, (_, i) => {
      const a = (i / 32) * Math.PI * 2;
      return { x: Math.cos(a) * 1.9, z: Math.sin(a) * 1.9, angle: a, phase: i * 0.42, teal: i % 4 === 0 };
    }),
    []
  );

  const beaconMeta = useMemo(
    () => Array.from({ length: 22 }, (_, i) => {
      const theta = Math.acos(1 - (2 * (i + 0.5)) / 22);
      const phi = Math.PI * (1 + Math.sqrt(5)) * i;
      const rad = 2.15 + (i % 3) * 0.26;
      return {
        pos: [Math.sin(theta) * Math.cos(phi) * rad, Math.sin(theta) * Math.sin(phi) * rad, Math.cos(theta) * rad],
        teal: i % 2 === 0,
        scale: 0.78 + (i % 4) * 0.18
      };
    }),
    []
  );

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [mats, geos]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!isPaused) timeRef.current += dt;
    const t = timeRef.current;
    const damp = 1 - Math.exp(-3.6 * dt);

    burstRef.current = Math.max(burstRef.current * Math.exp(-3.2 * dt), input.pulse);
    targetColor.setHex(story.accentHex);

    mats.core.emissive.lerp(targetColor, damp);
    mats.ringWarm.color.lerp(targetColor, damp);
    mats.ringWarm.emissive.lerp(targetColor, damp);
    mats.eqWarm.color.lerp(targetColor, damp);
    mats.eqWarm.emissive.lerp(targetColor, damp);

    const root = rootRef.current;
    if (root) {
      root.position.x = THREE.MathUtils.lerp(root.position.x, story.object.position.x, damp);
      root.position.y = THREE.MathUtils.lerp(root.position.y, story.object.position.y, damp);
      root.position.z = THREE.MathUtils.lerp(root.position.z, story.object.position.z, damp);
      const s = story.object.scale * (1 + burstRef.current * 0.09);
      root.scale.setScalar(THREE.MathUtils.lerp(root.scale.x, s, damp));
      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, story.object.rotation.y + input.x * 0.35, damp);
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, story.object.rotation.x - input.y * 0.25, damp);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.24;
      coreRef.current.rotation.x = t * 0.12;
    }
    if (knotRef.current) {
      knotRef.current.rotation.y = t * 0.28;
      knotRef.current.rotation.z = t * 0.14;
    }
    if (ringARef.current) ringARef.current.rotation.z = t * 0.24;
    if (ringBRef.current) ringBRef.current.rotation.z = -t * 0.18;
    if (ringCRef.current) ringCRef.current.rotation.x = 0.45 + t * 0.11;

    if (eqRef.current) {
      eqRef.current.rotation.y = t * 0.18;
      eqRef.current.children.forEach((mesh, idx) => {
        const meta = eqMeta[idx];
        mesh.scale.y = 0.18 + Math.abs(Math.sin(t * 2.8 + meta.phase)) * 0.65 + burstRef.current * 0.72;
      });
    }
    if (beaconGroupRef.current) {
      beaconGroupRef.current.rotation.y = -t * 0.1;
      beaconGroupRef.current.children.forEach((mesh, idx) => {
        mesh.rotation.y = t * 0.8 + idx;
        mesh.scale.setScalar(beaconMeta[idx].scale + Math.sin(t * 2 + idx) * 0.12 + burstRef.current * 0.22);
      });
    }
  });

  return (
    <group ref={rootRef} position={[2.15, 0.05, 0]}>
      <mesh ref={coreRef} geometry={geos.core} material={mats.core} castShadow receiveShadow />
      <mesh ref={knotRef} geometry={geos.knot} material={mats.knot} castShadow />

      <mesh ref={ringARef} geometry={geos.ringA} material={mats.ringWarm} rotation={[1.1, 0.3, 0]} />
      <mesh ref={ringBRef} geometry={geos.ringB} material={mats.ringTeal} rotation={[-0.78, 0.65, 0]} />
      <mesh ref={ringCRef} geometry={geos.ringC} material={mats.ringIvory} rotation={[0.45, -1.1, 0]} />

      <group ref={eqRef} rotation={[0.5, 0, 0]}>
        {eqMeta.map((m, i) => (
          <mesh
            key={i}
            geometry={geos.bar}
            material={m.teal ? mats.eqTeal : mats.eqWarm}
            position={[m.x, 0, m.z]}
            rotation={[0, -m.angle, 0]}
          />
        ))}
      </group>

      <group ref={beaconGroupRef}>
        {beaconMeta.map((b, i) => (
          <mesh
            key={i}
            geometry={geos.beacon}
            material={b.teal ? mats.eqTeal : mats.eqWarm}
            position={b.pos}
          />
        ))}
      </group>
    </group>
  );
}
