import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { PauseCircle, RotateCcw, Search, ShieldCheck, Trophy } from 'lucide-react';
import { CERT_SAMPLE_DB } from '../data/content.js';
import { DecryptedText, StarBorder } from './reactbits/index.js';

const GRID = 7;
const SLOTS = Array.from({ length: GRID * GRID }, (_, idx) => {
  const x = Math.floor(idx / GRID);
  const z = idx % GRID;
  return { x, z, dist: Math.hypot(x - 3, z - 3) };
}).sort((a, b) => a.dist - b.dist);

function ArenaScene({ mintedCount, dragRot }) {
  const groupRef = useRef(null);
  const geo = useMemo(() => new THREE.BoxGeometry(0.84, 1, 0.84), []);
  const matCenter = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: '#f7f3ea', emissive: '#ff8a2b', emissiveIntensity: 0.45, metalness: 0.85, roughness: 0.14, clearcoat: 1 }),
    []
  );
  const matWarm = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: '#ff8a2b', emissive: '#944300', emissiveIntensity: 0.35, metalness: 0.72, roughness: 0.22, clearcoat: 0.9 }),
    []
  );
  const matTeal = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: '#18e0b4', emissive: '#09634f', emissiveIntensity: 0.4, metalness: 0.72, roughness: 0.2, clearcoat: 0.9 }),
    []
  );

  const heights = useMemo(() => SLOTS.map((_, i) => (i === 0 ? 2.15 : 0.45 + ((i * 17) % 10) * 0.14)), []);
  const currentH = useRef(SLOTS.map(() => 0.01));

  useEffect(() => () => {
    geo.dispose();
    matCenter.dispose();
    matWarm.dispose();
    matTeal.dispose();
  }, [geo, matCenter, matWarm, matTeal]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (!dragRot.current.dragging) dragRot.current.targetY += dt * 0.18;
    dragRot.current.currentY = THREE.MathUtils.lerp(dragRot.current.currentY, dragRot.current.targetY, 1 - Math.exp(-7 * dt));

    const g = groupRef.current;
    if (!g) return;
    g.rotation.y = dragRot.current.currentY;
    const meshGroup = g.children[1];
    if (!meshGroup) return;
    meshGroup.children.forEach((mesh, idx) => {
      const target = idx < mintedCount ? heights[idx] + Math.sin(t * 1.9 + idx) * 0.05 : 0.001;
      currentH.current[idx] += (target - currentH.current[idx]) * (1 - Math.exp(-8 * dt));
      const h = currentH.current[idx];
      mesh.visible = h > 0.025;
      mesh.scale.y = Math.max(0.01, h);
      mesh.position.y = h / 2 - 0.15;
    });
  });

  return (
    <group ref={groupRef}>
      <gridHelper args={[9.2, 10, '#2b3042', '#171a24']} position={[0, -0.15, 0]} />
      <group>
        {SLOTS.map((slot, idx) => (
          <mesh
            key={idx}
            geometry={geo}
            material={idx === 0 ? matCenter : idx % 5 === 0 ? matTeal : matWarm}
            position={[(slot.x - 3) * 0.98, 0, (slot.z - 3) * 0.98]}
            castShadow
            receiveShadow
          />
        ))}
      </group>
      <ContactShadows position={[0, -0.16, 0]} opacity={0.6} scale={11} blur={2.4} far={4} resolution={256} />
    </group>
  );
}

class ArenaBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return <div className="arena-fallback">3D Arena preview requires WebGL.</div>;
    return this.props.children;
  }
}

export default function StreakArenaR3F() {
  const [blocks, setBlocks] = useState(14);
  const [streak, setStreak] = useState(3);
  const [paused, setPaused] = useState(false);
  const [feed, setFeed] = useState('Drag the R3F 3D frontier to orbit • Win Match to mint a permanent PBR block.');
  const [certInput, setCertInput] = useState('IU-CERT-2026-0001');
  const [certResult, setCertResult] = useState(null);
  const [certError, setCertError] = useState('');
  const dragRot = useRef({ dragging: false, lastX: 0, targetY: 0.45, currentY: 0.45 });

  const level = blocks >= 28 ? 'National Sovereign' : blocks >= 20 ? 'Core League Finalist' : blocks >= 12 ? 'Rising Challenger' : 'Stage Regular';

  const winMatch = () => {
    const next = Math.min(SLOTS.length, blocks + 1);
    setBlocks(next);
    setStreak((s) => s + 1);
    setPaused(false);
    setFeed(`Block #${String(next).padStart(3, '0')} minted permanently on the 3D frontier!`);
  };

  const loseMatch = () => {
    setStreak(0);
    setPaused(true);
    setFeed('Streak paused — your rank and minted 3D blocks stay 100% SAVED.');
  };

  const verifyCert = (e) => {
    e.preventDefault();
    const id = certInput.trim().toUpperCase();
    const match = CERT_SAMPLE_DB[id];
    if (match) {
      setCertResult({ id, ...match });
      setCertError('');
    } else {
      setCertResult(null);
      setCertError('No match. Try IU-CERT-2026-0001 or IU-CERT-2026-0042 (demo registry).');
    }
  };

  return (
    <section className="section arena-section" id="streak-arena">
      <div className="container">
        <div className="section-head gs-reveal">
          <span className="eyebrow">
            <DecryptedText text="REACT THREE FIBER · 3D STREAK ARENA" />
          </span>
          <h2>
            Win to mint permanent <em className="serif-accent">3D blocks.</em> Lose? It pauses — never resets.
          </h2>
          <p className="section-desc">
            Powered by a second interactive React Three Fiber viewport with MeshPhysicalMaterial blocks, soft contact shadows, and exact-ID HR certificate verification.
          </p>
        </div>

        <div className="arena-grid gs-reveal">
          <div className="arena-viewport-card">
            <div className="arena-hud">
              <div>
                <span className="mono-label">MINTED FRONTIER</span>
                <strong>{blocks} / 10,000 <span className="subtle-inline">(Demo: {blocks}/49)</span></strong>
              </div>
              <div>
                <span className="mono-label">RANK &amp; STREAK</span>
                <strong>{level} · {streak}🔥</strong>
              </div>
            </div>

            <div
              className="arena-3d-canvas"
              role="img"
              aria-label="Interactive React Three Fiber 3D Streak Arena. Drag horizontally to orbit."
              onPointerDown={(e) => { dragRot.current.dragging = true; dragRot.current.lastX = e.clientX; }}
              onPointerUp={() => { dragRot.current.dragging = false; }}
              onPointerLeave={() => { dragRot.current.dragging = false; }}
              onPointerMove={(e) => {
                if (!dragRot.current.dragging) return;
                dragRot.current.targetY += (e.clientX - dragRot.current.lastX) * 0.009;
                dragRot.current.lastX = e.clientX;
              }}
            >
              <ArenaBoundary>
                <Canvas
                  dpr={[1, 2]}
                  shadows="percentage"
                  camera={{ position: [7.5, 6.2, 8.2], fov: 38 }}
                  gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
                >
                  <ambientLight intensity={0.7} />
                  <directionalLight position={[6, 10, 5]} intensity={1.8} color="#fff0d8" castShadow />
                  <pointLight position={[-5, 3, -4]} intensity={18} color="#18e0b4" />
                  <pointLight position={[5, 4, 4]} intensity={12} color="#ff8a2b" />
                  <Suspense fallback={null}>
                    <ArenaScene mintedCount={blocks} dragRot={dragRot} />
                  </Suspense>
                </Canvas>
              </ArenaBoundary>
            </div>

            <div className="arena-controls">
              <StarBorder color="#FF8A2B">
                <button type="button" className="btn btn-primary btn-sm" onClick={winMatch}>
                  <Trophy size={15} /> Win Match (+1 3D Block)
                </button>
              </StarBorder>
              <button type="button" className="btn btn-outline btn-sm" onClick={loseMatch}>
                <PauseCircle size={15} /> Simulate Loss (Pauses Only)
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setBlocks(14); setStreak(3); setPaused(false); setFeed('Arena reset to demo baseline (14 blocks).'); }}>
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <motion.p key={feed} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`arena-feed ${paused ? 'is-paused' : ''}`} role="status">
              {feed}
            </motion.p>
          </div>

          <div className="arena-side-stack">
            <div className="cert-verifier-card">
              <div className="cert-head">
                <ShieldCheck size={22} className="accent-mint" />
                <div>
                  <span className="mono-label">FOR HR, COLLEGES &amp; RECRUITERS</span>
                  <h3>Verify Certificate by Unique ID</h3>
                </div>
              </div>
              <p className="cert-note">
                Exact-ID lookup eliminates duplicate-name confusion. Try <code>IU-CERT-2026-0001</code> or <code>IU-CERT-2026-0042</code>.
              </p>
              <form onSubmit={verifyCert} className="cert-form">
                <input type="text" value={certInput} onChange={(e) => setCertInput(e.target.value)} aria-label="Certificate ID" />
                <button type="submit" className="btn btn-primary btn-sm"><Search size={15} /> Verify</button>
              </form>
              {certError && <p className="cert-error">{certError}</p>}
              {certResult && (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="cert-badge-card">
                  <span className="pill pill-mint">✓ Verified Active · {certResult.id}</span>
                  <h4>{certResult.name}</h4>
                  <p>{certResult.college}</p>
                  <dl className="cert-meta">
                    <div><dt>Event</dt><dd>{certResult.event}</dd></div>
                    <div><dt>Honour</dt><dd>{certResult.rank}</dd></div>
                    <div><dt>Signed By</dt><dd>{certResult.issuer}</dd></div>
                    <div><dt>Issued</dt><dd>{certResult.date}</dd></div>
                  </dl>
                </motion.div>
              )}
            </div>
            <div className="arena-pillars">
              <div className="arena-mini-pillar"><strong>Pauses on Loss</strong><span>Losing never resets your rank or blocks — momentum stays locked.</span></div>
              <div className="arena-mini-pillar"><strong>1v1 Block Duels</strong><span>Challenge holders in Debate, JAM, Extempore, or Turncoat formats.</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
