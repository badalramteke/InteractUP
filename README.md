# InteractUp — 3D National Hackathon Redesign (Round 1)

A reimagined digital identity for **[InteractUp](https://www.interactup.in)** — *"India’s Open Stage for Youth Leadership & Speaking."*

**Live Site:** https://interactup-open-stage.pages.dev  
**GitHub Repo:** https://github.com/badalramteke/InteractUP

Built with **React 18 + Vite 6 + Three.js (WebGL 3D) + GSAP (ScrollTrigger) + Framer Motion + Lucide Icons**, deployed live on Cloudflare Pages.

## Key Features
- **Interactive Three.js WebGL 3D Stage:** Geodesic wireframe core, glowing nucleus, 3 tilted orbital acoustic rings, 32 pulsing 3D equalizer monoliths, 260-node Fibonacci voice constellation, damped pointer parallax, scroll depth, live color morphing per audience, and a WCAG 2.2.2 Pause/Play motion toggle.
- **GSAP + ScrollTrigger & Framer Motion Choreography:** Top scroll-progress laser bar, cinematic hero stagger, scroll-triggered reveals, magnetic spring `layoutId` sliding pills/underlines, `AnimatePresence` cross-fades, and cursor-tracked **3D perspective `TiltCard`s**.
- **Dynamic 4-Audience Lens Switcher:** Instant personalization for Students & Young Pros, Colleges & Institutions, Companies & Brands, and Communities & Founders.
- **Live 30-Second Speaker Booth:** Web Speech API (`en-IN`) live mic mode, animated Framer Motion waveform bars, 1-click *Run Sample Pitch* demo, WPM pacing meter, filler-word X-ray `<mark>` highlighter, animated SVG clarity score ring (`/100`), and tailored next-drill coaching.
- **Filterable Flagship Programs:** Animated bento grid for *STRAT-X*, *University Immersion Program (New Delhi NCR)*, *Connect Circles*, *Fluency & Turncoat Labs*, and *InteractUp Nexus National Hackathon*.
- **Animated Pan-India Campus Map:** Glowing SVG map with flowing arcs and interactive pins across New Delhi NCR, Bengaluru, Mumbai, Pune, Hyderabad, Nagpur, and Kolkata.
- **Accessible Native `<dialog>` Modals:** *Join / Launch Chapter / Partner* modal (`localStorage` demo persistence) + 60-second *Judge Tour* guide.

## Project Structure
```text
├── web/                              # React + Vite + Three.js + GSAP + Framer Motion app
│   ├── src/
│   │   ├── components/
│   │   │   ├── HeroScene3D.jsx       # Real WebGL 3D scene (Three.js)
│   │   │   ├── TiltCard.jsx          # 3D perspective spotlight card (Framer Motion)
│   │   │   ├── SpeakerBooth.jsx      # Live 30s speech diagnostic booth
│   │   │   ├── CampusMap.jsx         # Animated India campus network map
│   │   │   ├── ConnectModal.jsx      # Native accessible <dialog>
│   │   │   └── TourModal.jsx         # 60s Judge Tour <dialog>
│   │   ├── data/content.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   └── vite.config.js
├── site/                             # Initial zero-build static snapshot
├── docs/
│   ├── InteractUp_Round1_Submission.docx
│   ├── Walkthrough_Video_Script.md
│   └── build_submission_docx.py
├── deploy.ps1                        # One-command rebuild & Cloudflare Pages deploy
└── README.md
```

## Run Locally & Deploy
```powershell
cd web
npm install
npm run dev

# Build & re-deploy to the exact same live URL:
cd ..
.\deploy.ps1 -Build
```
