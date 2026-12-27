(() => {
  'use strict';

  // ---- Audience dynamic data ----
  const AUDIENCE_COPY = {
    student: {
      title: 'Where shy voices turn into <em class="serif-accent">national stages.</em>',
      subtitle: 'Practice impromptu speaking in our free 30s Speaker Booth, join weekly Connect Circles, and graduate to live corporate sprints and STRAT-X national finals.',
      primaryCta: 'Try the 30s Speaker Booth',
      primaryAction: 'booth',
      secondaryCta: 'Explore Flagships',
      secondaryHref: '#programs',
      metrics: [
        ['Campus Chapters', '45+'],
        ['Active Speakers', '5,000+'],
        ['City Hubs', '12+'],
        ['Speaker Booth Cost', 'Free']
      ]
    },
    college: {
      title: 'Turn every campus into a <em class="serif-accent">leadership arena.</em>',
      subtitle: 'Launch an official InteractUp Campus Chapter or bring a multi-day University Immersion Program to New Delhi—measurable confidence, live audits, and placement readiness.',
      primaryCta: 'Launch a Campus Chapter',
      primaryAction: 'college',
      secondaryCta: 'See Immersion Hub',
      secondaryHref: '#network',
      metrics: [
        ['Partner Campuses', '45+'],
        ['Immersion Hub', 'New Delhi'],
        ['Disciplines', 'MBA·Engg·Law'],
        ['Student Evaluation', 'Scorecard']
      ]
    },
    brand: {
      title: 'Co-create challenges with India’s <em class="serif-accent">boldest young minds.</em>',
      subtitle: 'Swap static campus posters for STRAT-X live case briefs, Gen-Z field audits across 45+ campuses, and Nexus hackathon sprints judged by your leadership.',
      primaryCta: 'Partner on a Challenge',
      primaryAction: 'brand',
      secondaryCta: 'Inspect National Reach',
      secondaryHref: '#network',
      metrics: [
        ['Campus Reach', '45+'],
        ['City Pulse Hubs', '12+'],
        ['Execution Model', 'Live Briefs'],
        ['Talent Signal', 'Pre-Vetted']
      ]
    },
    community: {
      title: 'Build your circle. Test your <em class="serif-accent">boldest pitch.</em>',
      subtitle: 'Low-ego Connect Circles, weekend mixers, mock pitch roasts, and pan-India hackathon stages where students, creators, and aspiring founders grow together.',
      primaryCta: 'Host or Join a Circle',
      primaryAction: 'community',
      secondaryCta: 'See Member Journey',
      secondaryHref: '#journey',
      metrics: [
        ['City Hubs', '12+'],
        ['Circle Format', 'Hybrid'],
        ['Flagship Arenas', 'STRAT-X·Nexus'],
        ['Community Vibe', 'Low-Ego']
      ]
    }
  };

  // ---- Header scroll state + mobile nav ----
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // ---- Interactive 3D-Depth Acoustic Constellation Canvas ----
  const canvas = document.getElementById('stageCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const motionToggle = document.getElementById('motionToggle');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isPaused = reducedMotionQuery.matches;
  let pointerX = 0;
  let pointerY = 0;
  let rafId = null;

  const nodes = Array.from({ length: 54 }, (_, i) => {
    const theta = Math.acos(1 - (2 * (i + 0.5)) / 54);
    const phi = Math.PI * (1 + Math.sqrt(5)) * i;
    return {
      x: Math.sin(theta) * Math.cos(phi),
      y: Math.sin(theta) * Math.sin(phi),
      z: Math.cos(theta),
      size: i % 6 === 0 ? 3.4 : 1.9,
      accent: i % 9 === 0 ? '#2CE5A7' : i % 4 === 0 ? '#FF8A2B' : '#F7F3EA'
    };
  });

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  let angle = 0;
  function drawStage() {
    if (!canvas || !ctx) return;
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    ctx.clearRect(0, 0, w, h);

    const cx = w > 900 ? w * 0.74 : w * 0.5;
    const cy = h * 0.46;
    const radius = Math.min(w, h) * (w > 900 ? 0.36 : 0.34);

    if (!isPaused) angle += 0.0028;
    const rotY = angle + pointerX * 0.25;
    const rotX = -0.22 + pointerY * 0.2;

    const projected = nodes.map((n) => {
      // Y-axis rotation
      const x1 = n.x * Math.cos(rotY) - n.z * Math.sin(rotY);
      const z1 = n.z * Math.cos(rotY) + n.x * Math.sin(rotY);
      // X-axis rotation
      const y2 = n.y * Math.cos(rotX) - z1 * Math.sin(rotX);
      const z2 = z1 * Math.cos(rotX) + n.y * Math.sin(rotX);
      const depth = 1 / (2.5 - z2);
      return {
        sx: cx + x1 * radius * depth * 2.1,
        sy: cy + y2 * radius * depth * 2.1,
        z: z2,
        alpha: Math.max(0.14, (z2 + 1.2) / 2.2),
        size: n.size * (depth * 2.15),
        accent: n.accent
      };
    });

    // Subtle constellation edges
    ctx.lineWidth = 0.8;
    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        const a = projected[i];
        const b = projected[j];
        const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (dist < radius * 0.56) {
          ctx.strokeStyle = `rgba(255, 138, 43, ${0.14 * (1 - dist / (radius * 0.56))})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }
    }

    // Draw nodes sorted by depth
    projected.sort((a, b) => a.z - b.z).forEach((p) => {
      ctx.globalAlpha = p.alpha * 0.85;
      ctx.fillStyle = p.accent;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    if (!isPaused) rafId = requestAnimationFrame(drawStage);
  }

  function syncMotionButton() {
    if (!motionToggle) return;
    motionToggle.querySelector('.motion-icon').textContent = isPaused ? '▶' : '⏸';
    motionToggle.querySelector('.motion-label').textContent = isPaused ? 'Play motion' : 'Pause motion';
    motionToggle.setAttribute('aria-label', isPaused ? 'Play background constellation animation' : 'Pause background constellation animation');
  }

  if (canvas) {
    resizeCanvas();
    window.addEventListener('resize', () => { resizeCanvas(); if (isPaused) drawStage(); });
    window.addEventListener('pointermove', (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
    syncMotionButton();
    drawStage();

    motionToggle?.addEventListener('click', () => {
      isPaused = !isPaused;
      syncMotionButton();
      if (!isPaused) drawStage();
      else if (rafId) cancelAnimationFrame(rafId);
    });
  }

  // ---- Audience Lens + Synchronized Tabs ----
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const heroPrimaryCta = document.getElementById('heroPrimaryCta');
  const heroSecondaryCta = document.getElementById('heroSecondaryCta');
  const heroMetrics = document.getElementById('heroMetrics');
  const heroLensBtns = Array.from(document.querySelectorAll('.lens-pill'));
  const tabBtns = Array.from(document.querySelectorAll('[data-audience-tab]'));
  const tabPanels = {
    student: document.getElementById('panel-student'),
    college: document.getElementById('panel-college'),
    brand: document.getElementById('panel-brand'),
    community: document.getElementById('panel-community')
  };

  let currentAudience = 'student';

  function selectAudience(key, scrollTabs = false) {
    if (!AUDIENCE_COPY[key]) return;
    currentAudience = key;
    const data = AUDIENCE_COPY[key];

    heroTitle.innerHTML = data.title;
    heroSubtitle.textContent = data.subtitle;
    heroPrimaryCta.textContent = data.primaryCta;
    heroPrimaryCta.dataset.primaryAction = data.primaryAction;
    heroSecondaryCta.textContent = data.secondaryCta;
    heroSecondaryCta.setAttribute('href', data.secondaryHref);

    heroMetrics.innerHTML = data.metrics
      .map(([label, value]) => `<div class="metric-item"><dt>${label}</dt><dd>${value}</dd></div>`)
      .join('');

    heroLensBtns.forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.audience === key));
    });

    tabBtns.forEach((btn) => {
      const selected = btn.dataset.audienceTab === key;
      btn.setAttribute('aria-selected', String(selected));
      if (selected && scrollTabs) {
        btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });

    Object.entries(tabPanels).forEach(([id, panel]) => {
      if (!panel) return;
      if (id === key) {
        panel.removeAttribute('hidden');
        panel.setAttribute('tabindex', '0');
      } else {
        panel.hidden = 'until-found';
        panel.removeAttribute('tabindex');
      }
    });
  }

  heroLensBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectAudience(btn.dataset.audience));
  });

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectAudience(btn.dataset.audienceTab, true));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = tabBtns[(idx + dir + tabBtns.length) % tabBtns.length];
        next.focus();
        selectAudience(next.dataset.audienceTab, true);
      }
    });
  });

  // Sync hidden="until-found" find-in-page matches
  Object.entries(tabPanels).forEach(([id, panel]) => {
    panel?.addEventListener('beforematch', () => selectAudience(id));
  });

  heroPrimaryCta.addEventListener('click', () => {
    if (currentAudience === 'student') {
      document.getElementById('speaker-booth')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      openConnectDialog(currentAudience);
    }
  });

  // ---- 30-Second Speaker Booth ----
  const PROMPTS = [
    '“Convince a room of college founders why listening beats pitching in the first 30 seconds.”',
    '“Should colleges grade communication skills alongside coding and calculus? Take a bold stand.”',
    '“Pitch an idea that fixes campus employability with under ₹10,000 in starting capital.”',
    '“Explain your favorite technology to your grandparents without using a single buzzword.”',
    '“You just walked onto a national stage after forgetting your opening line. Recover strong.”'
  ];

  const SAMPLES = [
    'So um basically, when you walk into a room of builders, like, most people just rush to talk about their app. Actually, I think if you pause and ask one sharp question first, you immediately earn trust. You know, great leaders do not fill every silence with words — they listen for the real problem, reframe it clearly, and then pitch a solution that truly sticks. Pause, breathe, and own your stage.',
    'Every student has an idea worth hearing, yet too many of us stay quiet because we fear stumbling over one sentence. InteractUp changes that in thirty seconds at a time. When you practice speaking weekly with honest peers, your voice steadies, filler words vanish, and confidence becomes muscle memory. Stop waiting for the perfect script — take the mic today and build your clarity live.'
  ];

  const FILLER_REGEX = /\b(um+|uh+|er+|ah+|like|basically|actually|literally|sort of|kind of|you know|totally|honestly)\b/gi;

  const waveBarsEl = document.getElementById('waveBars');
  const bars = Array.from({ length: 28 }, () => {
    const d = document.createElement('span');
    d.className = 'wave-bar';
    waveBarsEl?.appendChild(d);
    return d;
  });

  const boothPrompt = document.getElementById('boothPrompt');
  const shufflePromptBtn = document.getElementById('shufflePromptBtn');
  const micRecordBtn = document.getElementById('micRecordBtn');
  const micBtnLabel = document.getElementById('micBtnLabel');
  const sampleRunBtn = document.getElementById('sampleRunBtn');
  const analyzeTextBtn = document.getElementById('analyzeTextBtn');
  const resetBoothBtn = document.getElementById('resetBoothBtn');
  const transcriptInput = document.getElementById('transcriptInput');
  const boothTimer = document.getElementById('boothTimer');
  const boothStatus = document.getElementById('boothStatus');

  const clarityScoreEl = document.getElementById('clarityScore');
  const scoreRing = document.getElementById('scoreRing');
  const wpmValue = document.getElementById('wpmValue');
  const wpmBar = document.getElementById('wpmBar');
  const wpmHint = document.getElementById('wpmHint');
  const fillerCountEl = document.getElementById('fillerCount');
  const fillerBar = document.getElementById('fillerBar');
  const fillerHint = document.getElementById('fillerHint');
  const wordCountEl = document.getElementById('wordCount');
  const verdictLabel = document.getElementById('verdictLabel');
  const verdictHint = document.getElementById('verdictHint');
  const highlightedTranscript = document.getElementById('highlightedTranscript');
  const nextDrillText = document.getElementById('nextDrillText');

  let promptIdx = 0;
  let sampleIdx = 0;
  let recognition = null;
  let isRecording = false;
  let timerInterval = null;
  let waveInterval = null;
  let elapsedSec = 0;

  shufflePromptBtn?.addEventListener('click', () => {
    promptIdx = (promptIdx + 1) % PROMPTS.length;
    boothPrompt.textContent = PROMPTS[promptIdx];
  });

  function setIdleWave() {
    bars.forEach((b, i) => {
      b.classList.remove('active');
      b.style.height = `${18 + (i % 5) * 6}%`;
    });
  }
  setIdleWave();

  function animateWave() {
    bars.forEach((b) => {
      const h = 18 + Math.random() * 82;
      b.style.height = `${h}%`;
      b.classList.toggle('active', h > 42);
    });
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function analyzeSpeech(text, durationSec = 30) {
    const clean = text.trim();
    if (!clean) {
      boothStatus.textContent = 'Add a few words first — or click “Run Sample Pitch”.';
      return;
    }
    const words = clean.split(/\s+/).filter(Boolean);
    const totalWords = words.length;
    const effectiveSec = Math.max(8, durationSec);
    const wpm = Math.round((totalWords / effectiveSec) * 60);

    const matches = clean.match(FILLER_REGEX) || [];
    const fillers = matches.length;
    const fillerRatio = fillers / Math.max(1, totalWords);

    // Score calculation (max 100)
    const pacePenalty = wpm >= 125 && wpm <= 165 ? 0 : Math.min(28, Math.round(Math.abs(wpm - 145) * 0.45));
    const fillerPenalty = Math.min(35, fillers * 6);
    const lengthPenalty = totalWords >= 45 ? 0 : Math.min(20, Math.round((45 - totalWords) * 0.5));
    const score = Math.max(38, Math.min(99, 98 - pacePenalty - fillerPenalty - lengthPenalty));

    clarityScoreEl.textContent = String(score);
    scoreRing.className = 'score-ring ' + (score >= 82 ? 'good' : score >= 65 ? 'warn' : 'alert');

    wpmValue.textContent = `${wpm} WPM`;
    wpmBar.style.width = `${Math.min(100, Math.round((wpm / 220) * 100))}%`;
    wpmBar.style.background = wpm >= 125 && wpm <= 165 ? 'var(--mint)' : 'var(--amber)';
    wpmHint.textContent = wpm > 165 ? 'A little fast — add 1s pauses' : wpm < 125 ? 'Slightly slow — lift energy' : 'Ideal stage cadence!';

    fillerCountEl.textContent = `${fillers}`;
    fillerBar.style.width = `${Math.min(100, Math.round(fillerRatio * 600))}%`;
    fillerHint.textContent = fillers === 0 ? 'Zero fillers detected — crisp!' : `${fillers} flagged in X-ray below`;

    wordCountEl.textContent = `${totalWords} words`;

    if (score >= 85) {
      verdictLabel.textContent = 'Stage Ready';
      verdictLabel.style.color = 'var(--mint)';
      verdictHint.textContent = 'Confident rhythm & crisp voice';
      nextDrillText.textContent = 'Challenge yourself in a live STRAT-X jury Q&A or host a peer Connect Circle!';
    } else if (score >= 68) {
      verdictLabel.textContent = 'Rising Voice';
      verdictLabel.style.color = 'var(--amber)';
      verdictHint.textContent = 'Strong core, trim filler words';
      nextDrillText.textContent = 'Try replacing each flagged filler word with a calm 1-second silent pause inside a Weekly Fluency Lab.';
    } else {
      verdictLabel.textContent = 'Warming Up';
      verdictLabel.style.color = 'var(--coral)';
      verdictHint.textContent = 'Great first rep — do one more';
      nextDrillText.textContent = 'Re-run the same prompt for 30 seconds at 140 WPM with zero rush. Consistency beats perfection!';
    }

    const safe = escapeHtml(clean);
    highlightedTranscript.innerHTML = safe.replace(FILLER_REGEX, (m) => `<mark class="filler-tag">${m}</mark>`);
    boothStatus.textContent = `Scored ${totalWords} words in ~${effectiveSec}s · Clarity ${score}/100.`;
  }

  function stopRecording() {
    isRecording = false;
    micBtnLabel.textContent = 'Start Live Mic';
    clearInterval(timerInterval);
    clearInterval(waveInterval);
    setIdleWave();
    if (recognition) {
      try { recognition.stop(); } catch (_) {}
    }
    if (transcriptInput.value.trim()) {
      analyzeSpeech(transcriptInput.value, Math.max(10, elapsedSec));
    }
  }

  micRecordBtn?.addEventListener('click', () => {
    if (isRecording) {
      stopRecording();
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      boothStatus.textContent = 'Browser mic transcription unavailable — running Sample Pitch demo instead.';
      sampleRunBtn?.click();
      return;
    }

    transcriptInput.value = '';
    elapsedSec = 0;
    boothTimer.textContent = '00:30';
    isRecording = true;
    micBtnLabel.textContent = 'Stop & Score';
    boothStatus.textContent = 'Listening live… speak clearly for up to 30 seconds.';
    waveInterval = setInterval(animateWave, 110);

    timerInterval = setInterval(() => {
      elapsedSec += 1;
      const rem = Math.max(0, 30 - elapsedSec);
      boothTimer.textContent = `00:${String(rem).padStart(2, '0')}`;
      if (rem === 0) stopRecording();
    }, 1000);

    recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (e) => {
      const text = Array.from(e.results).map((r) => r[0].transcript).join(' ');
      transcriptInput.value = text;
    };
    recognition.onerror = () => {
      stopRecording();
      boothStatus.textContent = 'Mic permission declined or unavailable — click “Run Sample Pitch” to demo!';
    };
    try {
      recognition.start();
    } catch (_) {
      stopRecording();
    }
  });

  sampleRunBtn?.addEventListener('click', () => {
    if (isRecording) stopRecording();
    const text = SAMPLES[sampleIdx % SAMPLES.length];
    sampleIdx += 1;
    transcriptInput.value = text;
    boothTimer.textContent = '00:00';
    waveInterval = setInterval(animateWave, 100);
    setTimeout(() => {
      clearInterval(waveInterval);
      setIdleWave();
      analyzeSpeech(text, 30);
    }, 550);
  });

  analyzeTextBtn?.addEventListener('click', () => analyzeSpeech(transcriptInput.value, 30));

  resetBoothBtn?.addEventListener('click', () => {
    if (isRecording) stopRecording();
    transcriptInput.value = '';
    boothTimer.textContent = '00:30';
    clarityScoreEl.textContent = '--';
    scoreRing.className = 'score-ring';
    wpmValue.textContent = '—';
    wpmBar.style.width = '0%';
    fillerCountEl.textContent = '—';
    fillerBar.style.width = '0%';
    wordCountEl.textContent = '—';
    verdictLabel.textContent = 'Waiting';
    verdictLabel.style.color = 'var(--amber)';
    verdictHint.textContent = 'Run a pitch to score';
    highlightedTranscript.textContent = 'Filler words you use will be flagged here so you can swap them for confident pauses.';
    boothStatus.textContent = 'Ready. Speak live, type your pitch, or click “Run Sample Pitch”.';
  });

  // ---- Program Filters ----
  const filterChips = Array.from(document.querySelectorAll('.filter-chip'));
  const programCards = Array.from(document.querySelectorAll('.program-card'));
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      filterChips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      programCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // ---- Interactive India Campus Network Map ----
  const HUBS = [
    {
      id: 'delhi', name: 'New Delhi NCR', x: 196, y: 144, flagship: true,
      badge: 'Flagship Immersion Hub', chapters: '12+', circles: '8 Active',
      format: 'Immersion · STRAT-X',
      desc: 'Home to InteractUp’s University Immersion Programs, mock press arenas, live market sprints, and national jury finales.'
    },
    {
      id: 'bengaluru', name: 'Bengaluru', x: 186, y: 384, flagship: true,
      badge: 'Connect Circles Hub', chapters: '9+', circles: '10 Active',
      format: 'Circles · Nexus Tech',
      desc: 'Thriving peer-to-peer founder & student mixers, weekend speaking labs, and design-tech product sprints.'
    },
    {
      id: 'mumbai', name: 'Mumbai', x: 116, y: 286, flagship: false,
      badge: 'Corporate & Pitch Hub', chapters: '7+', circles: '5 Active',
      format: 'Live Projects · Debates',
      desc: 'High-energy case sprints, brand audit collaborations, and turncoat debate nights across premier colleges.'
    },
    {
      id: 'pune', name: 'Pune', x: 132, y: 312, flagship: false,
      badge: 'Student Chapter Hub', chapters: '6+', circles: '4 Active',
      format: 'Fluency Labs · JAMs',
      desc: 'Strong student-led speaking chapters connecting engineering, management, and liberal arts cohorts.'
    },
    {
      id: 'hyderabad', name: 'Hyderabad', x: 218, y: 334, flagship: false,
      badge: 'Builder Hub', chapters: '5+', circles: '4 Active',
      format: 'Hackathons · Circles',
      desc: 'Growing community of tech builders, student debaters, and campus ambassadors collaborating across institutes.'
    },
    {
      id: 'nagpur', name: 'Nagpur', x: 198, y: 286, flagship: false,
      badge: 'Central India Hub', chapters: '4+', circles: '3 Active',
      format: 'Speaking · Audits',
      desc: 'Active regional connector bridging central India campuses into national InteractUp competitions.'
    },
    {
      id: 'kolkata', name: 'Kolkata', x: 326, y: 224, flagship: false,
      badge: 'East Debate Hub', chapters: '4+', circles: '3 Active',
      format: 'Mock Press · Debates',
      desc: 'Deep culture of parliamentary debating, literary storytelling, and cross-campus extempore forums.'
    }
  ];

  const mapNodesEl = document.getElementById('mapNodes');
  const hubButtonsEl = document.getElementById('hubButtons');
  const hubBadge = document.getElementById('hubBadge');
  const hubName = document.getElementById('hubName');
  const hubDesc = document.getElementById('hubDesc');
  const hubChapters = document.getElementById('hubChapters');
  const hubCircles = document.getElementById('hubCircles');
  const hubFormat = document.getElementById('hubFormat');
  const hubActionBtn = document.getElementById('hubActionBtn');

  function selectHub(id) {
    const hub = HUBS.find((h) => h.id === id) || HUBS[0];
    hubBadge.textContent = hub.badge;
    hubBadge.className = hub.flagship ? 'pill pill-amber' : 'pill pill-mint';
    hubName.textContent = hub.name;
    hubDesc.textContent = hub.desc;
    hubChapters.textContent = hub.chapters;
    hubCircles.textContent = hub.circles;
    hubFormat.textContent = hub.format;
    hubActionBtn.textContent = `Connect with ${hub.name}`;

    mapNodesEl?.querySelectorAll('.map-node').forEach((n) => {
      n.classList.toggle('selected', n.dataset.hub === hub.id);
    });
    hubButtonsEl?.querySelectorAll('.hub-chip').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.hub === hub.id);
    });
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  HUBS.forEach((hub) => {
    // SVG Node
    if (mapNodesEl) {
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'map-node');
      g.setAttribute('data-hub', hub.id);
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', `Inspect ${hub.name} hub`);

      const ring = document.createElementNS(SVG_NS, 'circle');
      ring.setAttribute('class', 'ring');
      ring.setAttribute('cx', hub.x);
      ring.setAttribute('cy', hub.y);
      ring.setAttribute('r', hub.flagship ? '14' : '11');
      ring.setAttribute('fill', hub.flagship ? 'rgba(255,138,43,0.18)' : 'rgba(44,229,167,0.16)');
      ring.setAttribute('stroke', hub.flagship ? 'rgba(255,138,43,0.6)' : 'rgba(44,229,167,0.5)');
      ring.setAttribute('stroke-width', '1.2');

      const core = document.createElementNS(SVG_NS, 'circle');
      core.setAttribute('class', 'core');
      core.setAttribute('cx', hub.x);
      core.setAttribute('cy', hub.y);
      core.setAttribute('r', hub.flagship ? '6' : '5');
      core.setAttribute('fill', hub.flagship ? '#FF8A2B' : '#2CE5A7');

      const label = document.createElementNS(SVG_NS, 'text');
      label.setAttribute('class', 'map-label');
      label.setAttribute('x', hub.x + (hub.id === 'mumbai' || hub.id === 'pune' ? -52 : 16));
      label.setAttribute('y', hub.y + (hub.id === 'pune' ? 16 : 4));
      label.textContent = hub.id === 'delhi' ? 'Delhi NCR' : hub.name;

      g.appendChild(ring);
      g.appendChild(core);
      g.appendChild(label);

      g.addEventListener('click', () => selectHub(hub.id));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectHub(hub.id);
        }
      });
      mapNodesEl.appendChild(g);
    }

    // Accessible quick chip button
    if (hubButtonsEl) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hub-chip';
      btn.dataset.hub = hub.id;
      btn.textContent = hub.name;
      btn.addEventListener('click', () => selectHub(hub.id));
      hubButtonsEl.appendChild(btn);
    }
  });
  selectHub('delhi');

  // ---- Native Dialogs (with Safari closedby fallback) ----
  const connectDialog = document.getElementById('connectDialog');
  const connectForm = document.getElementById('connectForm');
  const connectRole = document.getElementById('connectRole');
  const connectSuccess = document.getElementById('connectSuccess');
  const connectSuccessMsg = document.getElementById('connectSuccessMsg');
  const dialogCancelBtn = document.getElementById('dialogCancelBtn');
  const successDoneBtn = document.getElementById('successDoneBtn');
  const tourDialog = document.getElementById('tourDialog');

  function openConnectDialog(role = 'student') {
    if (!connectDialog) return;
    connectRole.value = role;
    connectForm.hidden = false;
    connectSuccess.hidden = true;
    connectDialog.showModal();
  }

  document.querySelectorAll('[data-open-connect]').forEach((el) => {
    el.addEventListener('click', () => openConnectDialog(el.dataset.openConnect));
  });

  dialogCancelBtn?.addEventListener('click', () => connectDialog?.close('cancel'));
  successDoneBtn?.addEventListener('click', () => connectDialog?.close('done'));

  connectForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(connectForm);
    const entry = Object.fromEntries(formData.entries());
    entry.submittedAt = new Date().toISOString();
    try {
      const prev = JSON.parse(localStorage.getItem('interactup_demo_leads') || '[]');
      prev.push(entry);
      localStorage.setItem('interactup_demo_leads', JSON.stringify(prev));
    } catch (_) {}
    connectForm.hidden = true;
    connectSuccess.hidden = false;
    connectSuccessMsg.textContent = `Thanks, ${entry.name}! Your ${entry.role} request for ${entry.org} is saved locally for this Round 1 prototype.`;
  });

  document.getElementById('tourTrigger')?.addEventListener('click', () => tourDialog?.showModal());
  document.getElementById('mobileTourTrigger')?.addEventListener('click', () => tourDialog?.showModal());
  document.querySelectorAll('.tour-jump').forEach((link) => {
    link.addEventListener('click', () => tourDialog?.close('jump'));
  });

  // Reset returnValue on close per Modern Web Guidance
  [connectDialog, tourDialog].forEach((dlg) => {
    dlg?.addEventListener('close', () => { dlg.returnValue = ''; });
  });

  // Fallback light-dismiss for browsers lacking dialog closedby (e.g. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e, dialog)) dialog.close(); });
    });
  }

  // ---- IntersectionObserver Fallback for Scroll Reveals ----
  if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
      matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealEls.forEach((el) => {
      el.classList.add('js-ready');
      io.observe(el);
    });
  }
})();
