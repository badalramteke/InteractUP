import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function TourModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (isOpen && !dlg.open) dlg.showModal();
    else if (!isOpen && dlg.open) dlg.close();
  }, [isOpen]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const handleClose = () => {
      dlg.returnValue = '';
      onClose?.();
    };
    dlg.addEventListener('close', handleClose);

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e) => { if (!('closedBy' in HTMLDialogElement.prototype)) pressedOutside = isOutside(e); };
    const onUp = (e) => {
      if (!('closedBy' in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) dlg.close();
    };
    dlg.addEventListener('pointerdown', onDown);
    dlg.addEventListener('pointerup', onUp);
    return () => {
      dlg.removeEventListener('close', handleClose);
      dlg.removeEventListener('pointerdown', onDown);
      dlg.removeEventListener('pointerup', onUp);
    };
  }, [onClose]);

  const jump = (id) => {
    dialogRef.current?.close('jump');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <dialog ref={dialogRef} id="tourDialog" closedby="any" aria-labelledby="tourDialogTitle">
      <div className="dialog-shell">
        <div className="dialog-head">
          <div>
            <span className="mono-label">ROUND 1 JUDGE GUIDE · REACT + 3D</span>
            <h1 id="tourDialogTitle">What to explore in 60 seconds</h1>
          </div>
          <form method="dialog">
            <button type="submit" value="cancel" className="dialog-close" aria-label="Close judge guide">
              <X size={18} />
            </button>
          </form>
        </div>
        <ol className="tour-list">
          <li>
            <strong>1. Real Three.js 3D Hero Stage + Audience Color Morph</strong>
            <p>Move your cursor across the WebGL acoustic globe, orbiting signal rings, and pulsing 3D equalizer bars. Switch audience pills to morph the 3D scene color &amp; energy live.</p>
          </li>
          <li>
            <strong>2. GSAP ScrollTrigger + Framer Motion Spring Physics</strong>
            <p>Notice the top scroll laser bar, hero entrance choreography, magnetic shared-layout sliding tab pills, and 3D perspective tilt cards with cursor spotlight sheen.</p>
            <button type="button" className="btn-link" onClick={() => jump('audiences')}>Jump to Audiences →</button>
          </li>
          <li>
            <strong>3. Live 30-Second Speaker Booth</strong>
            <p>Speak with your mic (Web Speech API) or click <em>Run Sample Pitch</em> for instant WPM pacing, filler-word X-ray highlighting, and an animated clarity score ring.</p>
            <button type="button" className="btn-link" onClick={() => jump('speaker-booth')}>Jump to Speaker Booth →</button>
          </li>
          <li>
            <strong>4. Filterable Flagships &amp; Animated India Hub Map</strong>
            <p>Filter STRAT-X, New Delhi Immersion, Connect Circles &amp; Nexus, then inspect city hubs across India’s 45+ campus chapter network.</p>
            <button type="button" className="btn-link" onClick={() => jump('network')}>Jump to Campus Map →</button>
          </li>
        </ol>
        <form method="dialog" className="form-actions">
          <button type="submit" value="close" className="btn btn-primary" autoFocus>Start Exploring</button>
        </form>
      </div>
    </dialog>
  );
}
