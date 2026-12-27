import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(255,255,255,0.72)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export default function HeroScene3D({ accentHex = 0xff8a2b, isPaused = false, pulseSignal = 0 }) {
  const hostRef = useRef(null);
  const accentRef = useRef(new THREE.Color(accentHex));
  const pausedRef = useRef(isPaused);
  const pulseRef = useRef(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    accentRef.current.setHex(accentHex);
    pulseRef.current = 1.0;
  }, [accentHex, pulseSignal]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x07080c, 0.055);
    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 100);
    camera.position.set(0, 0.35, 8.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // Dramatic 3-point auditorium lighting (per 3d-web-experience best practice)
    const ambient = new THREE.AmbientLight(0xd9e0f0, 0.42);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.35);
    keyLight.position.set(6, 5, 6);
    scene.add(keyLight);
    const accentLight = new THREE.PointLight(accentHex, 30, 24);
    accentLight.position.set(3.5, 2.2, 4.2);
    scene.add(accentLight);
    const rimLight = new THREE.PointLight(0x18e0b4, 22, 22);
    rimLight.position.set(-4.5, -2.5, 2.8);
    scene.add(rimLight);

    const stageGroup = new THREE.Group();
    const alignStage = () => {
      const w = container.clientWidth;
      stageGroup.position.x = w >= 980 ? 2.28 : 0;
      stageGroup.position.y = w >= 980 ? 0.08 : -0.4;
      const scale = w >= 980 ? 1.05 : w >= 640 ? 0.78 : 0.6;
      stageGroup.scale.setScalar(scale);
    };
    alignStage();
    scene.add(stageGroup);

    // 1. Brushed Obsidian Sculpted Core + Copper Geodesic Cage
    const obsidianGeo = new THREE.IcosahedronGeometry(0.92, 3);
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x11131a,
      emissive: accentHex,
      emissiveIntensity: 0.14,
      metalness: 0.92,
      roughness: 0.18
    });
    const obsidianMesh = new THREE.Mesh(obsidianGeo, obsidianMat);
    stageGroup.add(obsidianMesh);

    const cageGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const cageMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 0.3,
      metalness: 0.6,
      roughness: 0.25,
      wireframe: true,
      transparent: true,
      opacity: 0.62
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    stageGroup.add(cageMesh);

    // 2. Three Tilted Orbital Acoustic Wave Rings
    const ringConfigs = [
      { r: 2.15, tube: 0.02, rx: 1.12, ry: 0.32, color: accentHex, op: 0.85 },
      { r: 2.6, tube: 0.013, rx: -0.78, ry: 0.64, color: 0x18e0b4, op: 0.56 },
      { r: 3.05, tube: 0.01, rx: 0.42, ry: -1.12, color: 0xf7f3ea, op: 0.32 }
    ];
    const ringMeshes = ringConfigs.map((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.r, cfg.tube, 14, 128);
      const mat = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: cfg.op });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(cfg.rx, cfg.ry, 0);
      stageGroup.add(mesh);
      return mesh;
    });

    // 3. 36 Amphitheater 3D Soundwave Equalizer Monoliths
    const barCount = isMobile ? 24 : 36;
    const barGeo = new THREE.BoxGeometry(0.06, 1, 0.06);
    const eqGroup = new THREE.Group();
    eqGroup.rotation.x = 0.5;
    stageGroup.add(eqGroup);
    const eqBars = [];

    for (let i = 0; i < barCount; i++) {
      const a = (i / barCount) * Math.PI * 2;
      const isTeal = i % 5 === 0;
      const mat = new THREE.MeshStandardMaterial({
        color: isTeal ? 0x18e0b4 : accentHex,
        emissive: isTeal ? 0x18e0b4 : accentHex,
        emissiveIntensity: 0.46,
        metalness: 0.6,
        roughness: 0.25,
        transparent: true,
        opacity: 0.84
      });
      const bar = new THREE.Mesh(barGeo, mat);
      bar.position.set(Math.cos(a) * 1.96, 0, Math.sin(a) * 1.96);
      bar.lookAt(0, 0, 0);
      eqGroup.add(bar);
      eqBars.push({ mesh: bar, mat, phase: i * 0.38, isTeal });
    }

    // 4. Floating Campus Hub Beacon Nodes (45+ campuses metaphor)
    const beaconCount = isMobile ? 16 : 26;
    const beaconGeo = new THREE.OctahedronGeometry(0.065, 0);
    const beaconGroup = new THREE.Group();
    stageGroup.add(beaconGroup);
    const beacons = [];
    for (let i = 0; i < beaconCount; i++) {
      const theta = Math.acos(1 - (2 * (i + 0.5)) / beaconCount);
      const phi = Math.PI * (1 + Math.sqrt(5)) * i;
      const rad = 2.08 + (i % 3) * 0.28;
      const mat = new THREE.MeshStandardMaterial({
        color: i % 3 === 0 ? 0xf7f3ea : i % 2 === 0 ? 0x18e0b4 : accentHex,
        emissive: i % 2 === 0 ? 0x18e0b4 : accentHex,
        emissiveIntensity: 0.85,
        roughness: 0.2
      });
      const mesh = new THREE.Mesh(beaconGeo, mat);
      mesh.position.set(
        Math.sin(theta) * Math.cos(phi) * rad,
        Math.sin(theta) * Math.sin(phi) * rad,
        Math.cos(theta) * rad
      );
      beaconGroup.add(mesh);
      beacons.push({ mesh, mat, baseScale: 0.8 + (i % 4) * 0.22 });
    }

    // 5. Shimmering Fibonacci Voice Constellation Particles
    const pCount = isMobile ? 120 : 280;
    const positions = new Float32Array(pCount * 3);
    const colors = new Float32Array(pCount * 3);
    const palette = [new THREE.Color(0xff8a2b), new THREE.Color(0x18e0b4), new THREE.Color(0xf7f3ea), new THREE.Color(0xff4d5a)];
    for (let i = 0; i < pCount; i++) {
      const theta = Math.acos(1 - (2 * (i + 0.5)) / pCount);
      const phi = Math.PI * (1 + Math.sqrt(5)) * i;
      const rad = 2.3 + (i % 6) * 0.26;
      positions[i * 3] = Math.sin(theta) * Math.cos(phi) * rad;
      positions[i * 3 + 1] = Math.sin(theta) * Math.sin(phi) * rad;
      positions[i * 3 + 2] = Math.cos(theta) * rad;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const glowTex = createGlowTexture();
    const pMat = new THREE.PointsMaterial({
      size: 0.14,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const points = new THREE.Points(pGeo, pMat);
    stageGroup.add(points);

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let scrollFactor = 0;

    const onPointerMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollFactor = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };
    const onResize = () => {
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      alignStage();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let elapsed = 0;
    let rafId = 0;
    const targetColor = new THREE.Color(accentHex);

    const renderFrame = () => {
      const dt = Math.min(0.05, clock.getDelta());
      if (!pausedRef.current) elapsed += dt;

      targetColor.copy(accentRef.current);
      cageMat.color.lerp(targetColor, 0.06);
      cageMat.emissive.lerp(targetColor, 0.06);
      obsidianMat.emissive.lerp(targetColor, 0.06);
      ringMeshes[0].material.color.lerp(targetColor, 0.06);
      accentLight.color.lerp(targetColor, 0.06);
      pulseRef.current *= 0.92;

      curX += (targetX - curX) * 0.05;
      curY += (targetY - curY) * 0.05;

      const burst = 1 + pulseRef.current * 0.18;
      obsidianMesh.rotation.y = -elapsed * 0.35 + curX * 0.4;
      obsidianMesh.rotation.x = elapsed * 0.2;
      cageMesh.rotation.y = elapsed * 0.24 + curX * 0.45;
      cageMesh.rotation.x = elapsed * 0.13 + curY * 0.32;
      cageMesh.scale.setScalar((1 + Math.sin(elapsed * 1.4) * 0.025) * burst);

      ringMeshes[0].rotation.z = elapsed * 0.22;
      ringMeshes[1].rotation.z = -elapsed * 0.16;
      ringMeshes[2].rotation.x = 0.42 + elapsed * 0.1;

      eqGroup.rotation.y = elapsed * 0.17 + curX * 0.28;
      eqBars.forEach((b) => {
        b.mesh.scale.y = 0.2 + Math.abs(Math.sin(elapsed * 2.9 + b.phase)) * 0.62 + pulseRef.current * 0.7;
        if (!b.isTeal) {
          b.mat.color.lerp(targetColor, 0.06);
          b.mat.emissive.lerp(targetColor, 0.06);
        }
      });

      beaconGroup.rotation.y = -elapsed * 0.11;
      beacons.forEach((b, idx) => {
        b.mesh.rotation.y = elapsed * 0.8 + idx;
        b.mesh.scale.setScalar(b.baseScale + Math.sin(elapsed * 2.2 + idx) * 0.15 + pulseRef.current * 0.25);
      });

      points.rotation.y = elapsed * 0.075 + curX * 0.2;
      points.rotation.x = -curY * 0.16;

      // Scroll-driven 3D camera dive
      stageGroup.rotation.y = curX * 0.22 + scrollFactor * 0.9;
      camera.position.z = 8.6 - scrollFactor * 3.1;
      camera.position.y = 0.35 - scrollFactor * 1.1 - curY * 0.18;
      camera.lookAt(stageGroup.position.x * 0.35, 0, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    renderFrame();
    setReady(true);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      obsidianGeo.dispose(); obsidianMat.dispose();
      cageGeo.dispose(); cageMat.dispose();
      barGeo.dispose(); beaconGeo.dispose();
      pGeo.dispose(); pMat.dispose(); glowTex.dispose();
      ringMeshes.forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
      eqBars.forEach((b) => b.mat.dispose());
      beacons.forEach((b) => b.mat.dispose());
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []);

  if (webglFailed) return <div className="hero-webgl-fallback" aria-hidden="true" />;
  return (
    <div ref={hostRef} className={`hero-webgl-host ${ready ? 'is-ready' : ''}`} aria-hidden="true" />
  );
}
