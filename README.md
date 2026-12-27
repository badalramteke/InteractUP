# InteractUp — National Hackathon Redesign (Round 1)

A reimagined digital identity for **[InteractUp](https://www.interactup.in)** — *"India’s Open Stage for Youth Leadership & Speaking."*

Built as a zero-build, accessible, client-side interactive experience designed to deploy in under 30 seconds on Netlify Drop, Vercel, Cloudflare Pages, or GitHub Pages.

## Key Features
- **3D-Depth Acoustic Constellation Hero:** Interactive HTML5 Canvas sphere representing connected voices and 45+ campus nodes across India, with pointer tilt and a WCAG 2.2.2 Pause/Play motion toggle.
- **Dynamic 4-Audience Lens Switcher:** Synchronized hero & tabbed tracks serving:
  1. Students & Young Professionals
  2. Colleges & Educational Institutions
  3. Companies, Brands & Partners
  4. Communities, Event Participants & Aspiring Entrepreneurs
- **Live 30-Second Speaker Booth:** Browser-based Web Speech API microphone mode (`en-IN`), live waveform bar animation, 1-click *Run Sample Pitch* demo fallback, real-time WPM pacing gauge, filler-word X-ray highlighter (`um`, `uh`, `like`, `basically`, etc.), clarity score `/100`, and actionable next drill.
- **Filterable Flagship Programs:** Bento showcase for *STRAT-X*, *University Immersion Program (New Delhi NCR)*, *Connect Circles*, *Fluency & Turncoat Labs*, and *InteractUp Nexus National Hackathon*.
- **Interactive India Campus Network Map:** Stylized SVG network map with keyboard- and click-accessible hub nodes across New Delhi NCR, Bengaluru, Mumbai, Pune, Hyderabad, Nagpur, and Kolkata.
- **Native `<dialog>` Flows:** Tailored *Join / Launch Chapter / Partner* inquiry modal (persists locally via `localStorage` for backend-free testing) plus a 60-second *Judge Tour* guide.
- **Modern Web Standards & Accessibility:** Semantic landmarks, skip link, `:focus-visible` states, CSS scroll-driven animations (`animation-timeline: view()`) with `IntersectionObserver` fallback, `hidden="until-found"` tab panels, `prefers-reduced-motion` compliance, and Safari `closedby` dialog fallback.

## Project Structure
```text
├── site/                             # Drag-and-drop this folder to Netlify Drop / Vercel
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── docs/
│   ├── InteractUp_Round1_Submission.docx
│   ├── Walkthrough_Video_Script.md
│   └── build_submission_docx.py      # Re-run to update links in the .docx
└── README.md
```

## Quick Local Preview
Open `site/index.html` directly in Chrome/Edge, or run:
```bash
cd site
npx serve .
```

## Updating Links in the `.docx`
```bash
python docs/build_submission_docx.py \
  --live "https://your-site.netlify.app" \
  --repo "https://github.com/your-user/interactup-redesign" \
  --video "https://drive.google.com/file/d/..." \
  --team "Your Team Name" \
  --members "Badal Ramteke"
```
