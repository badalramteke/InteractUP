# InteractUp — Full React Three Fiber (R3F) 3D Open Stage

A cinema-grade, Awwwards-level reimagined digital identity for **[InteractUp](https://www.interactup.in)** (*"Accelerating Potential"*).

**Live Site:** https://interactup-open-stage.pages.dev  
**GitHub Repo:** https://github.com/badalramteke/InteractUP

Built with the full pinned **React 19.3 + Vite 8.4 + React Three Fiber 9.8 + Drei 10.7 + Three.js 0.187 + Postprocessing 3.2 + Lenis 1.3 + GSAP 3.15 + Framer Motion 12 + 14 React Bits components**, grounded in authentic `interactup.in` data and architected with `Kaushal830/3d-interactive-website-skill`.

## Key Highlights
- **Fixed Persistent R3F Studio Canvas (`r3f/src/components/3d/`):** Offline `RoomEnvironment` PBR lighting, `MeshPhysicalMaterial` (`clearcoat` + `iridescence`), `ACESFilmicToneMapping`, subtle `mipmapBlur` Bloom & Vignette, `three-compat.js` Timer-backed Clock shim, `SceneShell` fail-safe poster fallback, and `10,000` GPU GLSL wave particles in a single draw call.
- **6-Chapter `ScrollStory` Choreography:** Lenis smooth scroll synced with GSAP ScrollTrigger smoothly morphing camera, sculpture pose, particle density, and mood color across every section (`Hero → 13 Ecosystems → Live Audits → 30s Booth → R3F Streak Arena → Campus Map`).
- **Second Interactive R3F 3D Scene (`StreakArenaR3F.jsx`):** Drag-to-orbit 3D voxel conquest archipelago where winning mints permanent rising PBR blocks and losing **pauses — never resets**, plus an exact-ID `IU-CERT-2026-0001` HR certificate verifier.
- **14 React Bits Components:** `SplitText`, `BlurText`, `DecryptedText`, `ShinyText`, `RotatingText`, `CountUp`, `ScrollVelocity`, `CircularText`, `ClickSpark`, `Magnet`, `SpotlightCard`, `TiltedCard`, `StarBorder`, and magnifying bottom `Dock`.
- **100% Authentic `interactup.in` Content & Actionable Tools:** Founder Aditya Govil, Mrs. Shweta Shukla fluency batches, 6,000+ members, 45+ campuses, all 13 ecosystems, 6 pan-India Live Audit tracks, 7 College Chapter Benefits, NCC Charter, 30s Speaker Booth (with WhatsApp share), Circle Matcher Quiz, Viral LinkedIn Post Builder, and direct contact (`megha@interactup.in`, `+91 83838 48516`).

## Project Folders
- `r3f/` — **Active production app** (Full React Three Fiber + Lenis + GSAP + React Bits)
- `web/` — Previous vanilla Three.js + React 18 snapshot
- `site/` — Initial zero-build static HTML/CSS/JS snapshot
- `docs/` — Master compiled Round 1 Word doc (`.docx`), video script & generator script

## Rebuild & Re-Deploy (Same Live URL)
```powershell
.\deploy.ps1 -Build
```
