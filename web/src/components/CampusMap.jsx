import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HUBS } from '../data/content.js';

export default function CampusMap({ onConnect }) {
  const [selectedId, setSelectedId] = useState('delhi');
  const hub = HUBS.find((h) => h.id === selectedId) || HUBS[0];

  return (
    <section className="section network-section" id="network">
      <div className="container">
        <div className="section-head gs-reveal">
          <span className="eyebrow">Pan-India Footprint</span>
          <h2>45+ Campus Chapters. <em className="serif-accent">One connected voice.</em></h2>
          <p className="section-desc">Explore InteractUp’s active hubs—click any city node to inspect its flagship activity and chapter focus.</p>
        </div>

        <div className="network-layout gs-reveal">
          <div className="map-frame">
            <div className="map-header">
              <span className="mono-label">INTERACTIVE HUB MAP · INDIA</span>
              <span className="map-legend">
                <span className="dot-amber" /> Flagship Hub
                <span className="dot-mint" /> Active Node
              </span>
            </div>
            <svg className="india-map" viewBox="0 0 460 520" role="img" aria-label="Stylized map of India showing InteractUp campus hubs across major cities">
              <defs>
                <radialGradient id="mapHalo" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#FF8A2B" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#07080C" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="460" height="520" fill="url(#mapHalo)" rx="18" />
              <g stroke="rgba(247,243,234,0.06)" strokeWidth="1">
                <line x1="0" y1="130" x2="460" y2="130" />
                <line x1="0" y1="260" x2="460" y2="260" />
                <line x1="0" y1="390" x2="460" y2="390" />
                <line x1="115" y1="0" x2="115" y2="520" />
                <line x1="230" y1="0" x2="230" y2="520" />
                <line x1="345" y1="0" x2="345" y2="520" />
              </g>
              <path
                d="M168 38 L215 32 L240 62 L232 95 L268 124 L318 148 L368 146 L402 174 L388 214 L344 218 L322 252 L288 292 L244 342 L222 404 L204 468 L184 484 L162 440 L142 380 L118 320 L102 256 L66 226 L62 190 L98 164 L132 132 L148 92 Z"
                fill="rgba(255,255,255,0.04)"
                stroke="rgba(247,243,234,0.25)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <g className="hub-arcs" stroke="rgba(255,138,43,0.42)" strokeWidth="1.4" fill="none" strokeDasharray="5 6">
                <path d="M196 144 Q130 220 116 286" />
                <path d="M196 144 Q145 240 132 312" />
                <path d="M196 144 Q210 265 186 384" />
                <path d="M196 144 Q255 185 326 224" />
                <path d="M196 144 Q190 210 198 286" />
                <path d="M196 144 Q225 275 218 334" />
              </g>
              {HUBS.map((h) => {
                const active = h.id === selectedId;
                return (
                  <g
                    key={h.id}
                    className={`map-node ${active ? 'selected' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${h.name} hub`}
                    onClick={() => setSelectedId(h.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(h.id);
                      }
                    }}
                  >
                    <circle
                      className="ring"
                      cx={h.x}
                      cy={h.y}
                      r={active ? 18 : h.flagship ? 14 : 11}
                      fill={h.flagship ? 'rgba(255,138,43,0.22)' : 'rgba(44,229,167,0.18)'}
                      stroke={active ? '#F7F3EA' : h.flagship ? 'rgba(255,138,43,0.75)' : 'rgba(44,229,167,0.6)'}
                      strokeWidth={active ? 2 : 1.2}
                    />
                    <circle
                      className="core"
                      cx={h.x}
                      cy={h.y}
                      r={h.flagship ? 6 : 5}
                      fill={h.flagship ? '#FF8A2B' : '#2CE5A7'}
                    />
                    <text
                      className="map-label"
                      x={h.x + (h.id === 'mumbai' || h.id === 'pune' ? -56 : 18)}
                      y={h.y + (h.id === 'pune' ? 16 : 4)}
                    >
                      {h.short}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <aside className="hub-detail-panel" aria-live="polite">
            <div className="hub-chip-row" role="group" aria-label="Select a city hub">
              {HUBS.map((h) => {
                const active = h.id === selectedId;
                return (
                  <button
                    key={h.id}
                    type="button"
                    className={`hub-chip ${active ? 'is-active' : ''}`}
                    onClick={() => setSelectedId(h.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="hubChipBg"
                        className="hub-chip-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="rel-z">{h.name}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={hub.id}
                className="hub-card"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
              >
                <span className={`pill ${hub.flagship ? 'pill-amber' : 'pill-mint'}`}>{hub.badge}</span>
                <h3>{hub.name}</h3>
                <p className="hub-desc">{hub.desc}</p>
                <dl className="hub-stats">
                  <div><dt>Chapters</dt><dd>{hub.chapters}</dd></div>
                  <div><dt>Connect Circles</dt><dd>{hub.circles}</dd></div>
                  <div><dt>Flagship Format</dt><dd>{hub.format}</dd></div>
                </dl>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => onConnect('college')}>
                  Connect with {hub.name} <ArrowUpRight size={15} />
                </button>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </section>
  );
}
