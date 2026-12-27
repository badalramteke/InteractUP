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
            <strong>1. Dual Three.js 3D Experiences + 14 React Bits Components</strong>
            <p>Brushed obsidian/copper 3D Acoustic Stage Globe (scroll dives into it!) plus an interactive 3D Voxel Streak Arena landmass, powered by SplitText, BlurText, DecryptedText, RotatingText, ScrollVelocity, SpotlightCard, TiltedCard, Magnet, ClickSpark, StarBorder, CircularText, and Floating Dock.</p>
          </li>
          <li>
            <strong>2. Real interactup.in Content &amp; 13 Ecosystems</strong>
            <p>Filter all 13 official ecosystems and inspect 6 pan-India Live Project &amp; Audit tracks (Mystery, Fixed Asset, Stock Audits &amp; Market Research).</p>
            <button type="button" className="btn-link" onClick={() => jump('ecosystems')}>Jump to 13 Ecosystems →</button>
          </li>
          <li>
            <strong>3. Live 30s Speaker Booth + 3D Streak Arena &amp; Cert Verifier</strong>
            <p>Test the live mic or 1-click sample pitch with WhatsApp score sharing, mint permanent 3D blocks, and verify <code>IU-CERT-2026-0001</code>.</p>
            <button type="button" className="btn-link" onClick={() => jump('streak-arena')}>Jump to 3D Arena →</button>
          </li>
          <li>
            <strong>4. Circle Matcher Quiz &amp; Viral LinkedIn Post Builder</strong>
            <p>Actionable utilities turning every visitor into a member, chapter partner, or brand collaborator.</p>
            <button type="button" className="btn-link" onClick={() => jump('circle-quiz')}>Jump to Action Tools →</button>
          </li>
        </ol>
        <form method="dialog" className="form-actions">
          <button type="submit" value="close" className="btn btn-primary" autoFocus>Start Exploring</button>
        </form>
      </div>
    </dialog>
  );
}
