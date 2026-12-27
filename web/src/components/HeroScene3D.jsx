import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(255,255,255,0.75)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.16)');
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

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 100);
    camera.position.set(0, 0.25, 8.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(accentHex, 26, 22);
    keyLight.position.set(4, 3.5, 4);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x2ce5a7, 16, 22);
    rimLight.position.set(-4, -2.5, 3);
    scene.add(rimLight);

    // Root stage group shifted right on desktop
    const stageGroup = new THREE.Group();
    const alignStage = () => {
      const w = container.clientWidth;
      stageGroup.position.x = w >= 960 ? 2.15 : 0;
      stageGroup.position.y = w >= 960 ? 0.1 : -0.35;
      const scale = w >= 960 ? 1.02 : w >= 640 ? 0.78 : 0.62;
      stageGroup.scale.setScalar(scale);
    };
    alignStage();
    scene.add(stageGroup);

    // 1. Central Geodesic Wireframe Core
    const coreGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 0.24,
      metalness: 0.45,
      roughness: 0.25,
      wireframe: true,
      transparent: true,
      opacity: 0.55
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    stageGroup.add(coreMesh);

    // Inner glowing nucleus
    const innerGeo = new THREE.IcosahedronGeometry(0.68, 2);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xf7f3ea,
      emissive: accentHex,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.75,
      transparent: true,
      opacity: 0.85
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    stageGroup.add(innerMesh);

    // 2. Three Orbital Acoustic Signal Rings
    const ringConfigs = [
      { r: 2.12, tube: 0.016, rx: 1.15, ry: 0.35, color: accentHex, op: 0.72 },
      { r: 2.55, tube: 0.012, rx: -0.78, ry: 0.65, color: 0x2ce5a7, op: 0.5 },
      { r: 2.98, tube: 0.01, rx: 0.4, ry: -1.1, color: 0xf7f3ea, op: 0.28 }
    ];
    const ringMeshes = ringConfigs.map((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.r, cfg.tube, 12, 110);
      const mat = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: cfg.op });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(cfg.rx, cfg.ry, 0);
      stageGroup.add(mesh);
      return mesh;
    });

    // 3. Circular 3D Amphitheater Soundwave Equalizer Bars
    const barCount = 32;
    const barGeo = new THREE.BoxGeometry(0.065, 1, 0.065);
    const eqBars = [];
    const eqGroup = new THREE.Group();
    eqGroup.rotation.x = 0.52;
    stageGroup.add(eqGroup);

    for (let i = 0; i < barCount; i++) {
      const a = (i / barCount) * Math.PI * 2;
      const mat = new THREE.MeshStandardMaterial({
        color: i % 4 === 0 ? 0x2ce5a7 : accentHex,
        emissive: i % 4 === 0 ? 0x2ce5a7 : accentHex,
        emissiveIntensity: 0.42,
        transparent: true,
        opacity: 0.78,
        roughness: 0.2
      });
      const bar = new THREE.Mesh(barGeo, mat);
      bar.position.set(Math.cos(a) * 1.92, 0, Math.sin(a) * 1.92);
      bar.lookAt(0, 0, 0);
      eqGroup.add(bar);
      eqBars.push({ mesh: bar, mat, phase: i * 0.42, accent: i % 4 !== 0 });
    }

    // 4. Shimmering Fibonacci Voice Constellation Particles
    const pCount = 260;
    const positions = new Float32Array(pCount * 3);
    const colors = new Float32Array(pCount * 3);
    const palette = [new THREE.Color(0xff8a2b), new THREE.Color(0x2ce5a7), new THREE.Color(0xf7f3ea), new THREE.Color(0xff4d5a)];
    for (let i = 0; i < pCount; i++) {
      const theta = Math.acos(1 - (2 * (i + 0.5)) / pCount);
      const phi = Math.PI * (1 + Math.sqrt(5)) * i;
      const rad = 2.15 + (i % 7) * 0.24;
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
      size: 0.16,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const points = new THREE.Points(pGeo, pMat);
    stageGroup.add(points);

    // 5. Distant Ambient Stardust
    const starCount = 120;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 18;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      starPos[i * 3 + 2] = -2 - Math.random() * 8;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ size: 0.08, map: glowTex, color: 0xf7f3ea, transparent: true, opacity: 0.35, depthWrite: false });
    scene.add(new THREE.Points(starGeo, starMat));

    // Smooth pointer parallax + scroll depth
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
      if (!pausedRef.current) {
        elapsed += dt;
      }

      // Smoothly lerp accent color & pulse burst
      targetColor.copy(accentRef.current);
      coreMat.color.lerp(targetColor, 0.06);
      coreMat.emissive.lerp(targetColor, 0.06);
      innerMat.emissive.lerp(targetColor, 0.06);
      ringMeshes[0].material.color.lerp(targetColor, 0.06);
      keyLight.color.lerp(targetColor, 0.06);
      pulseRef.current *= 0.93;

      curX += (targetX - curX) * 0.045;
      curY += (targetY - curY) * 0.045;

      const burst = 1 + pulseRef.current * 0.22;
      coreMesh.rotation.y = elapsed * 0.26 + curX * 0.45;
      coreMesh.rotation.x = elapsed * 0.14 + curY * 0.35;
      coreMesh.scale.setScalar((1 + Math.sin(elapsed * 1.4) * 0.03) * burst);

      innerMesh.rotation.y = -elapsed * 0.42;
      innerMesh.rotation.z = elapsed * 0.22;
      innerMesh.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.06 + pulseRef.current * 0.28);

      ringMeshes[0].rotation.z = elapsed * 0.22;
      ringMeshes[1].rotation.z = -elapsed * 0.17;
      ringMeshes[2].rotation.x = 0.4 + elapsed * 0.11;

      eqGroup.rotation.y = elapsed * 0.18 + curX * 0.3;
      eqBars.forEach((b) => {
        const wave = 0.22 + Math.abs(Math.sin(elapsed * 2.8 + b.phase)) * 0.56 + pulseRef.current * 0.65;
        b.mesh.scale.y = wave;
        if (b.accent) {
          b.mat.color.lerp(targetColor, 0.06);
          b.mat.emissive.lerp(targetColor, 0.06);
        }
      });

      points.rotation.y = elapsed * 0.08 + curX * 0.22;
      points.rotation.x = -curY * 0.18;

      stageGroup.rotation.y = curX * 0.25;
      stageGroup.position.z = -scrollFactor * 2.8;
      camera.position.y = 0.25 - scrollFactor * 1.25 - curY * 0.2;
      camera.lookAt(stageGroup.position.x * 0.35, 0, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      barGeo.dispose();
      pGeo.dispose();
      pMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      glowTex.dispose();
      ringMeshes.forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
      eqBars.forEach((b) => b.mat.dispose());
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []);

  if (webglFailed) {
    return <div className="hero-webgl-fallback" aria-hidden="true" />;
  }

  return <div ref={hostRef} className="hero-webgl-host" aria-hidden="true" />;
}
