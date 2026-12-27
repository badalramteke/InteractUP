import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { ShieldCheck, Trophy, PauseCircle, RotateCcw, Search } from 'lucide-react';
import { CERT_SAMPLE_DB } from '../data/content.js';
import { DecryptedText, StarBorder } from './reactbits/index.js';

const GRID_SIZE = 7;

function buildCoords() {
  const arr = [];
  for (let x = 0; x < GRID_SIZE; x++) {
    for (let z = 0; z < GRID_SIZE; z++) {
      const dist = Math.hypot(x - 3, z - 3);
      arr.push({ x, z, dist });
    }
  }
  return arr.sort((a, b) => a.dist - b.dist);
}
const ORDERED_SLOTS = buildCoords();

export default function StreakArena3D() {
  const mountRef = useRef(null);
  const [blocks, setBlocks] = useState(14);
  const [streak, setStreak] = useState(3);
  const [level, setLevel] = useState('Rising Challenger');
  const [pausedBanner, setPausedBanner] = useState(false);
  const [feed, setFeed] = useState('Drag the 3D frontier to orbit • Win Match to mint a glowing permanent block.');
  const [certInput, setCertInput] = useState('IU-CERT-2026-0001');
  const [certResult, setCertResult] = useState(null);
  const [certError, setCertError] = useState('');
  const blocksRef = useRef(blocks);

  useEffect(() => {
    blocksRef.current = blocks;
  }, [blocks]);

  const computeLevel = (n) => {
    if (n >= 28) return 'National Sovereign';
    if (n >= 20) return 'Core League Finalist';
    if (n >= 12) return 'Rising Challenger';
    if (n >= 6) return 'Stage Regular';
    return 'Newcomer';
  };

  const winMatch = () => {
    const next = Math.min(ORDERED_SLOTS.length, blocks + 1);
    setBlocks(next);
    setStreak((s) => s + 1);
    setLevel(computeLevel(next));
    setPausedBanner(false);
    setFeed(`Block #${String(next).padStart(3, '0')} minted permanently on the frontier! Streak extended.`);
  };

  const loseMatch = () => {
    setStreak(0);
    setPausedBanner(true);
    setFeed('Streak paused — your rank and minted 3D blocks are 100% SAVED. Next win resumes right here!');
  };

  const resetArena = () => {
    setBlocks(14);
    setStreak(3);
    setLevel('Rising Challenger');
    setPausedBanner(false);
    setFeed('Arena reset to demo baseline (14 minted blocks).');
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
      setCertError('No certificate matched. Try IU-CERT-2026-0001 or IU-CERT-2026-0042 (demo registry).');
    }
  };

  // Real Three.js Interactive 3D Voxel Archipelago
  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, el.clientWidth / Math.max(1, el.clientHeight), 0.1, 60);
    camera.position.set(7.5, 6.2, 8.2);
    camera.lookAt(0, 0.4, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const dir = new THREE.DirectionalLight(0xffe7c6, 1.5);
    dir.position.set(6, 10, 5);
    scene.add(dir);
    const rim = new THREE.PointLight(0x18e0b4, 18, 22);
    rim.position.set(-5, 3, -4);
    scene.add(rim);

    const world = new THREE.Group();
    scene.add(world);

    // Subtle frontier grid floor
    const grid = new THREE.GridHelper(9.5, 10, 0x2a2f3e, 0x161923);
    grid.position.y = -0.15;
    world.add(grid);

    const geo = new THREE.BoxGeometry(0.84, 1, 0.84);
    const tiles = ORDERED_SLOTS.map((slot, idx) => {
      const isCenter = idx === 0;
      const isTeal = idx % 5 === 0 && !isCenter;
      const mat = new THREE.MeshStandardMaterial({
        color: isCenter ? 0xf7f3ea : isTeal ? 0x18e0b4 : 0xff8a2b,
        emissive: isCenter ? 0xff8a2b : isTeal ? 0x0b6e57 : 0x5c2b05,
        emissiveIntensity: 0.35,
        metalness: 0.38,
        roughness: 0.28,
        transparent: true,
        opacity: 0.94
      });
      const mesh = new THREE.Mesh(geo, mat);
      const targetH = isCenter ? 2.15 : 0.48 + ((idx * 17) % 10) * 0.14;
      mesh.position.set((slot.x - 3) * 0.98, 0.01, (slot.z - 3) * 0.98);
      mesh.scale.y = 0.001;
      mesh.visible = false;
      world.add(mesh);
      return { mesh, mat, targetH, currentH: 0.001 };
    });

    // Pointer drag orbit
    let dragging = false;
    let lastX = 0;
    let rotY = 0.38;
    let targetRotY = 0.38;

    const onDown = (e) => { dragging = true; lastX = e.clientX; };
    const onUp = () => { dragging = false; };
    const onMove = (e) => {
      if (!dragging) return;
      targetRotY += (e.clientX - lastX) * 0.008;
      lastX = e.clientX;
    };
    const onResize = () => {
      camera.aspect = el.clientWidth / Math.max(1, el.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', onResize);

    let raf = 0;
    let t = 0;
    const render = () => {
      t += 0.016;
      if (!dragging) targetRotY += 0.0022;
      rotY += (targetRotY - rotY) * 0.08;
      world.rotation.y = rotY;

      const count = blocksRef.current;
      tiles.forEach((tile, idx) => {
        const active = idx < count;
        const goal = active ? tile.targetH + Math.sin(t * 1.8 + idx) * 0.06 : 0.001;
        tile.currentH += (goal - tile.currentH) * 0.12;
        tile.mesh.visible = tile.currentH > 0.03;
        tile.mesh.scale.y = Math.max(0.01, tile.currentH);
        tile.mesh.position.y = tile.currentH / 2 - 0.15;
      });

      renderer.render(scene, camera);
      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      geo.dispose();
      tiles.forEach((tile) => tile.mat.dispose());
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <section className="section arena-section" id="streak-arena">
      <div className="container">
        <div className="section-head gs-reveal">
          <span className="eyebrow">
            <DecryptedText text="INTERACTUP STREAK ARENA · 3D BLOCK CONQUEST" />
          </span>
          <h2>
            Win to mint permanent <em className="serif-accent">3D blocks.</em> Lose? It pauses — never resets.
          </h2>
          <p className="section-desc">
            Inspired by InteractUp’s 10,000-block conquest landmass and HR-verifiable certificate ladder. Drag the 3D arena to orbit, simulate wins &amp; losses, and verify a sample certificate ID.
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

            <div ref={mountRef} className="arena-3d-canvas" role="img" aria-label="Interactive 3D Streak Arena block landmass. Drag horizontally to orbit." />

            <div className="arena-controls">
              <StarBorder color="#FF8A2B">
                <button type="button" className="btn btn-primary btn-sm" onClick={winMatch}>
                  <Trophy size={15} /> Win Match (+1 3D Block)
                </button>
              </StarBorder>
              <button type="button" className="btn btn-outline btn-sm" onClick={loseMatch}>
                <PauseCircle size={15} /> Simulate Loss (Pauses Only)
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={resetArena}>
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <motion.p
              key={feed}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`arena-feed ${pausedBanner ? 'is-paused' : ''}`}
              role="status"
              aria-live="polite"
            >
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
                <input
                  type="text"
                  value={certInput}
                  onChange={(e) => setCertInput(e.target.value)}
                  placeholder="IU-CERT-2026-0001"
                  aria-label="Certificate ID"
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  <Search size={15} /> Verify
                </button>
              </form>
              {certError && <p className="cert-error">{certError}</p>}
              {certResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="cert-badge-card"
                >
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
              <div className="arena-mini-pillar">
                <strong>Pauses on Loss</strong>
                <span>Losing never resets your rank or blocks — momentum stays locked.</span>
              </div>
              <div className="arena-mini-pillar">
                <strong>1v1 Block Duels</strong>
                <span>Challenge holders in Debate, JAM, Extempore, or Turncoat formats.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
