"""Generate the compiled Round 1 InteractUp National Hackathon submission (.docx)."""

import argparse
from datetime import datetime
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Inches, Pt, RGBColor

DRIVE_FOLDER_DEFAULT = "https://drive.google.com/drive/folders/1PcfcegwZ5ytWlXNwP8t0Aw_cUdXqxwDf"


def set_cell_bg(cell, hex_color: str):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_padding(cell, top=100, bottom=100, left=140, right=140):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = OxmlElement("w:tcMar")
    for side, val in (("top", top), ("bottom", bottom), ("left", left), ("right", right)):
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tc_mar.append(node)
    tc_pr.append(tc_mar)


def add_hyperlink(paragraph, text: str, url: str, color="C85A00"):
    if not url.startswith("http"):
        run = paragraph.add_run(text)
        run.bold = True
        run.font.color.rgb = RGBColor(0x8A, 0x3A, 0x00)
        return
    part = paragraph.part
    r_id = part.relate_to(
        url,
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
        is_external=True,
    )
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), r_id)
    new_run = OxmlElement("w:r")
    r_pr = OxmlElement("w:rPr")
    c = OxmlElement("w:color")
    c.set(qn("w:val"), color)
    r_pr.append(c)
    u = OxmlElement("w:u")
    u.set(qn("w:val"), "single")
    r_pr.append(u)
    new_run.append(r_pr)
    t = OxmlElement("w:t")
    t.text = text
    new_run.append(t)
    hyperlink.append(new_run)
    paragraph._p.append(hyperlink)


def style_heading(doc, text: str, level: int = 1):
    h = doc.add_heading(text, level=level)
    for run in h.runs:
        run.font.name = "Calibri"
        if level == 1:
            run.font.color.rgb = RGBColor(0x14, 0x17, 0x20)
            run.font.size = Pt(16)
        else:
            run.font.color.rgb = RGBColor(0xC8, 0x5A, 0x00)
            run.font.size = Pt(12.5)
    return h


def build_doc(args, out_path: Path):
    doc = Document()

    # Page margins
    for section in doc.sections:
        section.top_margin = Inches(0.65)
        section.bottom_margin = Inches(0.65)
        section.left_margin = Inches(0.75)
        section.right_margin = Inches(0.75)

    # Default Normal style
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10.5)
    normal.font.color.rgb = RGBColor(0x22, 0x24, 0x2C)

    # Title Banner Table
    banner = doc.add_table(rows=1, cols=1)
    banner.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = banner.cell(0, 0)
    set_cell_bg(cell, "0A0B0F")
    set_cell_padding(cell, top=220, bottom=220, left=260, right=260)
    p1 = cell.paragraphs[0]
    r_kicker = p1.add_run("INTERACTUP NATIONAL HACKATHON  ·  ROUND 1 SUBMISSION\n")
    r_kicker.font.size = Pt(9)
    r_kicker.font.bold = True
    r_kicker.font.color.rgb = RGBColor(0xFF, 0x8A, 0x2B)
    r_title = p1.add_run("InteractUp — The Open Stage")
    r_title.font.size = Pt(24)
    r_title.font.bold = True
    r_title.font.color.rgb = RGBColor(0xF7, 0xF3, 0xEA)
    p2 = cell.add_paragraph()
    p2.paragraph_format.space_before = Pt(4)
    r_sub = p2.add_run(
        "Reimagining the Digital Identity of India’s Youth Leadership, Public Speaking & Experiential Learning Ecosystem"
    )
    r_sub.font.size = Pt(11)
    r_sub.font.color.rgb = RGBColor(0xC9, 0xC4, 0xBA)

    doc.add_paragraph("")

    # Metadata Strip
    meta = doc.add_table(rows=2, cols=2)
    meta.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta.style = "Table Grid"
    meta_rows = [
        ("Team / Participant", args.team),
        ("Member(s)", args.members),
        ("Organization / College", args.college),
        ("Submission Date", datetime.now().strftime("%d %B %Y")),
    ]
    for idx, (k, v) in enumerate(meta_rows):
        r, c = divmod(idx, 2)
        cell_mc = meta.cell(r, c)
        set_cell_bg(cell_mc, "F7F3EA")
        set_cell_padding(cell_mc, top=80, bottom=80, left=120, right=120)
        p = cell_mc.paragraphs[0]
        rk = p.add_run(f"{k}: ")
        rk.bold = True
        rk.font.size = Pt(10)
        p.add_run(v).font.size = Pt(10)

    # Section 1: Submission Links
    style_heading(doc, "1. Required Submission Links", level=1)
    links_table = doc.add_table(rows=1, cols=3)
    links_table.style = "Table Grid"
    links_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    headers = ["Deliverable", "Link / Location", "Status"]
    for i, h_txt in enumerate(headers):
        hc = links_table.rows[0].cells[i]
        set_cell_bg(hc, "141720")
        set_cell_padding(hc, top=90, bottom=90, left=110, right=110)
        p = hc.paragraphs[0]
        rr = p.add_run(h_txt)
        rr.bold = True
        rr.font.color.rgb = RGBColor(0xF7, 0xF3, 0xEA)

    deliverables = [
        ("Live Website (Deployed URL)", args.live, "Ready" if args.live.startswith("http") else "Paste URL after deploy"),
        ("Source Code (GitHub or Drive Zip)", args.repo, "Ready" if args.repo.startswith("http") else "Included in Drive / paste GitHub URL"),
        ("Google Drive Folder (Public Viewer)", args.drive, "Created — verify public sharing"),
        ("Walkthrough Video (60–90s)", args.video, "Ready" if args.video.startswith("http") else "Upload .mp4 to Drive & paste link"),
        ("Project Documentation", "Section 2 of this Word document", "Included"),
        ("Tools & AI Disclosure", "Section 3 of this Word document", "Included"),
    ]
    for label, link_val, status in deliverables:
        row = links_table.add_row().cells
        for cell_item in row:
            set_cell_padding(cell_item, top=80, bottom=80, left=110, right=110)
        row[0].paragraphs[0].add_run(label).bold = True
        lp = row[1].paragraphs[0]
        add_hyperlink(lp, link_val, link_val)
        row[2].paragraphs[0].add_run(status)

    # Section 2: Project Documentation
    style_heading(doc, "2. Project Documentation", level=1)

    style_heading(doc, "2.1 Concept & Creative Direction — “The Open Stage”", level=2)
    doc.add_paragraph(
        "InteractUp (www.interactup.in) is a pan-India youth NGO bridging academic theory and real-world execution "
        "through public speaking, Connect Circles, 45+ campus chapters, University Immersion Programs in New Delhi, "
        "and national competitions such as STRAT-X and the Nexus National Hackathon. Our redesign reimagines the "
        "platform as “The Open Stage”: a dark-midnight auditorium canvas lit by warm spotlight amber (#FF8A2B), "
        "editorial ivory typography (#F7F3EA), coral signal highlights (#FF4D5A), and live mint indicators (#2CE5A7). "
        "Instead of a static brochure, every screen invites immediate interaction—speak, filter, inspect, or join."
    )

    style_heading(doc, "2.2 Multi-Audience Information Architecture", level=2)
    aud_bullets = [
        "Students & Young Professionals: Instant access to the free 30-Second Speaker Booth, weekly fluency batches, Connect Circles, and portfolio-grade STRAT-X live projects.",
        "Colleges & Educational Institutions: Dedicated chapter-launch flow highlighting 45+ partner campuses, New Delhi University Immersion cohorts, cross-discipline fit, and communication baseline scorecards.",
        "Companies, Brands & Partners: Clear pathways to sponsor STRAT-X live case briefs, run rapid Gen-Z field audits across 12+ city hubs, and join Nexus hackathon hiring juries.",
        "Communities, Event Participants & Aspiring Entrepreneurs: Hybrid Connect Circles, low-ego pitch roasts, founder demo days, and pan-India builder collaborations.",
    ]
    for b in aud_bullets:
        doc.add_paragraph(b, style="List Bullet")

    style_heading(doc, "2.3 Key Interactive Features Built", level=2)
    feat_bullets = [
        "Interactive Three.js WebGL 3D Stage: Geodesic wireframe core, glowing nucleus, 3 tilted orbital acoustic signal rings, 32 pulsing 3D equalizer monoliths, and a 260-node Fibonacci voice constellation—with damped mouse parallax, scroll depth, live audience color morphing, and a WCAG 2.2.2 Pause/Play motion toggle.",
        "Dynamic Audience Lens Switcher (Framer Motion): Synchronized hero pills and tabbed deep-dive panels featuring spring-physics layoutId sliding indicators and AnimatePresence cross-fades that dynamically tailor headlines, metrics, and CTAs for all four target audiences.",
        "Live 30-Second Speaker Booth: Browser-native Web Speech API transcription (en-IN) with animated live waveform bars, 1-click “Run Sample Pitch” demo mode (works without microphone permission), real-time WPM pacing meter (130–160 sweet spot), filler-word detection & inline X-ray highlighting, clarity score (/100), and personalized next-drill guidance.",
        "Filterable Flagships Bento Grid: Interactive category chips for STRAT-X, University Immersion Program (New Delhi NCR), Connect Circles, Fluency & Turncoat Labs, and InteractUp Nexus National Hackathon.",
        "Interactive Pan-India Campus Hub Map: Custom geometric SVG India map with radiating connection arcs and clickable, keyboard-focusable pins for New Delhi NCR, Bengaluru, Mumbai, Pune, Hyderabad, Nagpur, and Kolkata.",
        "Native Accessible Dialog Flows & Judge Tour: Native HTML <dialog> modals for Join / Launch Chapter / Partner requests (saving demo leads locally in localStorage with zero backend risk) plus a 60-second Judge Tour popover guide.",
    ]
    for b in feat_bullets:
        doc.add_paragraph(b, style="List Bullet")

    style_heading(doc, "2.4 Design Decisions, Accessibility & Performance", level=2)
    design_bullets = [
        "Editorial Typography: Paired Bricolage Grotesque (bold display), Instrument Serif (italic editorial warmth), DM Sans (body clarity), and JetBrains Mono (telemetry scorecards).",
        "Modern React + Vite Code-Split Architecture: Modular React 18 components bundled with Vite 6 into separate cached chunks (three, motion, app), paired with GSAP 3 ScrollTrigger choreography, Framer Motion 12 spring physics, and cursor-tracked 3D perspective TiltCards—deployed worldwide on Cloudflare Pages.",
        "Inclusive Motion & Accessibility: Semantic landmarks, skip-to-content link, visible :focus-visible rings, scroll-driven CSS reveals (animation-timeline: view()) with IntersectionObserver fallback, prefers-reduced-motion respect, native <dialog> focus/scroll containment (overscroll-behavior: contain), and progressive light-dismiss fallback.",
    ]
    for b in design_bullets:
        doc.add_paragraph(b, style="List Bullet")

    style_heading(doc, "2.5 Development Approach", level=2)
    doc.add_paragraph(
        "Under an intensive rapid-sprint deadline, we prioritized high-leverage, zero-dependency engineering: "
        "(1) grounded research of www.interactup.in’s real programs, campus hubs, and speaking tools; "
        "(2) modular static architecture split cleanly into site/ (deployable bundle) and docs/ (automated Word generation + video script); "
        "(3) progressive enhancement so core interactive experiences—especially the 30-Second Speaker Booth—function flawlessly both with live microphone input and in instant judge-friendly demo mode; and "
        "(4) rapid deployment and end-to-end verification before final packaging."
    )

    # Section 3: Tools & AI Disclosure
    style_heading(doc, "3. Tools, Technologies & AI Disclosure", level=1)
    doc.add_paragraph(
        "In the spirit of full transparency required by the InteractUp National Hackathon, the table below lists every "
        "technology, development tool, platform, and AI assistant used to conceive, build, test, and package this Round 1 submission."
    )

    ai_table = doc.add_table(rows=1, cols=3)
    ai_table.style = "Table Grid"
    ai_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h_txt in enumerate(["Category", "Tool / Technology", "Exact Purpose / Role"]):
        hc = ai_table.rows[0].cells[i]
        set_cell_bg(hc, "141720")
        set_cell_padding(hc, top=85, bottom=85, left=105, right=105)
        rr = hc.paragraphs[0].add_run(h_txt)
        rr.bold = True
        rr.font.color.rgb = RGBColor(0xF7, 0xF3, 0xEA)

    disclosures = [
        ("Frontend Framework", "React 19.3 + Vite 8.4", "Full R3F cinema-grade SPA with three-compat.js Timer-backed Clock shim and code-split production bundle"),
        ("3D Engine (Full R3F)", "Three.js 0.187 + React Three Fiber 9.8 + Drei 10.7 + Postprocessing 3.2", "Persistent fixed studio Canvas with offline RoomEnvironment PBR, MeshPhysicalMaterial (clearcoat + iridescence), ACESFilmic tone mapping, mipmapBlur Bloom, Vignette, 10,000 GPU GLSL wave particles, 6-chapter ScrollStory camera choreography, plus second R3F 3D Streak Arena viewport"),
        ("Smooth Scroll & Motion", "Lenis 1.3.32 + GSAP 3.15.1 (ScrollTrigger) + Framer Motion 12", "Buttery Lenis scroll synced with ScrollTrigger, custom magnetic cursor, StageLoader intro, spring layoutId pills, AnimatePresence cross-fades & 3D TiltCards"),
        ("3D Architecture Skill", "Kaushal830/3d-interactive-website-skill (installed locally)", "Followed full R3F kit architecture (SceneShell fail-safe boundary, SceneRig studio lighting, RoomEnvironment, input.js unified mouse/touch/tilt, CSS film grain overlay, QUALITY_BAR rubric)"),
        ("React Bits Component Suite", "14 React Bits-inspired Components (MIT patterns)", "SplitText, BlurText, DecryptedText, ShinyText, RotatingText, CountUp, ScrollVelocity, CircularText, ClickSpark, Magnet, SpotlightCard, TiltedCard, StarBorder, and magnifying bottom Dock"),
        ("3D Architecture Reference", "3d-web-experience SKILL (davila7/claude-code-templates)", "PBR lighting, purposeful 3D metaphors, scroll-driven camera depth, mobile quality scaling, WebGL fallback, and GPU disposal"),
        ("Data Grounding", "Official interactup.in Ecosystem Data", "Real 6,000+ members, 45+ campuses, 13 ecosystems, 6 pan-India Live Audit tracks, 7 College Benefits, Founder Aditya Govil, Mrs. Shweta Shukla fluency batches, megha@interactup.in & WhatsApp"),
        ("Scroll & Motion", "GSAP 3 (ScrollTrigger) + Framer Motion 12", "Cinematic hero stagger, scroll-progress laser bar, ScrollTrigger reveals, spring-physics layoutId sliding pills/underlines, AnimatePresence transitions, 3D perspective TiltCards"),
        ("Icons & UI", "Lucide React + Native HTML5 <dialog>", "Crisp vector iconography, accessible modal focus/scroll containment with progressive Safari closedby fallback"),
        ("Browser Speech API", "Web Speech API (SpeechRecognition, en-IN)", "Optional live voice transcription for the 30-Second Speaker Booth with instant sample-pitch fallback & animated SVG score ring"),
        ("Typography", "Google Fonts (Bricolage Grotesque, Instrument Serif, DM Sans, JetBrains Mono)", "Display headlines, italic editorial accents, body readability, and monospace scorecard telemetry"),
        ("AI Coding Assistant", "Google Antigravity (Gemini)", "Accelerated research synthesis, React/3D/motion code authoring, accessibility alignment, and automated .docx generation"),
        ("Web Standards Reference", "Modern Web Guidance (modern-web-guidance)", "Best-practice implementation of native <dialog>, scroll containment, accessible tabs, and reduced-motion handling"),
        ("Documentation & Automation", "Python 3.13 + python-docx 1.2.0", "Automated compilation and styling of this master Round 1 Word submission document"),
        ("Cloud Storage & Hosting", "Google Drive + Cloudflare Pages (Wrangler)", "Walkthrough/supporting material storage and instant global HTTPS deployment to interactup-open-stage.pages.dev"),
        ("Source Control", "Git & GitHub", "Version-controlled repository hosting at github.com/badalramteke/InteractUP"),
        ("Recording & Media", "Screen Recorder (Xbox Game Bar / OBS / Loom)", "Capturing the 60–90 second interactive walkthrough video"),
    ]
    for cat, tool, purpose in disclosures:
        row = ai_table.add_row().cells
        for c in row:
            set_cell_padding(c, top=75, bottom=75, left=105, right=105)
        row[0].paragraphs[0].add_run(cat).bold = True
        row[1].paragraphs[0].add_run(tool)
        row[2].paragraphs[0].add_run(purpose)

    doc.add_paragraph("")
    p_note = doc.add_paragraph()
    rn = p_note.add_run("Human Direction & Verification Note: ")
    rn.bold = True
    p_note.add_run(
        "All concept scoping, deployment, Google Drive sharing permissions, video recording, live testing, and final submission verification "
        "were directed and validated by the participating team. No proprietary third-party datasets or uncredited templates were used."
    )

    # Section 4: Round 1 Submission Checklist
    style_heading(doc, "4. Quick Final Submission Checklist", level=1)
    checks = [
        "☐  Live Website URL pasted in Section 1 and verified loading in an incognito browser window.",
        "☐  Source code pushed to GitHub OR zipped (site/ + docs/ + README.md) and uploaded into Google Drive.",
        "☐  Walkthrough Video (.mp4, 60–90s) uploaded into Google Drive and link pasted in Section 1.",
        "☐  Google Drive folder sharing set to “Anyone with the link → Viewer”.",
        "☐  Team name, member names, and college verified in the metadata header table.",
    ]
    for chk in checks:
        p = doc.add_paragraph(chk)
        p.paragraph_format.space_after = Pt(3)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(out_path))
    print(f"SAVED: {out_path} ({out_path.stat().st_size} bytes)")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--live", default="[PASTE DEPLOYED LIVE URL HERE]")
    parser.add_argument("--repo", default="[PASTE GITHUB URL OR 'SEE DRIVE ZIP']")
    parser.add_argument("--drive", default=DRIVE_FOLDER_DEFAULT)
    parser.add_argument("--video", default="[PASTE WALKTHROUGH VIDEO DRIVE LINK HERE]")
    parser.add_argument("--team", default="[YOUR TEAM NAME]")
    parser.add_argument("--members", default="Badal Ramteke")
    parser.add_argument("--college", default="[YOUR COLLEGE / INSTITUTION]")
    parser.add_argument(
        "--out",
        default=str(Path(__file__).resolve().parent / "InteractUp_Round1_Submission.docx"),
    )
    args = parser.parse_args()
    build_doc(args, Path(args.out))


if __name__ == "__main__":
    main()
