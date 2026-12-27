import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

export default function ConnectModal({ openRole, onClose }) {
  const dialogRef = useRef(null);
  const [role, setRole] = useState(openRole || 'student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [goal, setGoal] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (openRole) {
      setRole(openRole);
      setSubmitted(false);
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [openRole]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const handleClose = () => {
      dlg.returnValue = '';
      onClose?.();
    };
    dlg.addEventListener('close', handleClose);

    // Light-dismiss fallback for browsers without closedby (e.g., Safari)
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const entry = { role, name, email, org, goal, submittedAt: new Date().toISOString() };
    try {
      const prev = JSON.parse(localStorage.getItem('interactup_demo_leads') || '[]');
      prev.push(entry);
      localStorage.setItem('interactup_demo_leads', JSON.stringify(prev));
    } catch {}
    setSubmitted(true);
  };

  return (
    <dialog ref={dialogRef} id="connectDialog" closedby="any" aria-labelledby="connectDialogTitle">
      <motion.div
        className="dialog-shell"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
      >
        <div className="dialog-head">
          <div>
            <span className="mono-label">GET INVOLVED</span>
            <h1 id="connectDialogTitle">Step onto the InteractUp Stage</h1>
          </div>
          <form method="dialog">
            <button type="submit" value="cancel" className="dialog-close" aria-label="Close dialog">
              <X size={18} />
            </button>
          </form>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="connect-form">
            <div className="form-row">
              <label htmlFor="connectRole">I am joining as a</label>
              <select id="connectRole" value={role} onChange={(e) => setRole(e.target.value)} required>
                <option value="student">Student / Young Professional</option>
                <option value="college">College / Educational Institution</option>
                <option value="brand">Company / Brand / Partner</option>
                <option value="community">Community Lead / Founder</option>
              </select>
            </div>
            <div className="form-grid-2">
              <div className="form-row">
                <label htmlFor="connectName">Full name</label>
                <input id="connectName" type="text" required autoComplete="name" autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aarav Sharma" />
              </div>
              <div className="form-row">
                <label htmlFor="connectEmail">Email address</label>
                <input id="connectEmail" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@campus.edu" />
              </div>
            </div>
            <div className="form-row">
              <label htmlFor="connectOrg">College, Company, or City Hub</label>
              <input id="connectOrg" type="text" required value={org} onChange={(e) => setOrg(e.target.value)} placeholder="e.g. New Delhi NCR / Your College" />
            </div>
            <div className="form-row">
              <label htmlFor="connectGoal">What would you love to build or experience?</label>
              <textarea id="connectGoal" rows={3} value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="Public speaking batch, campus chapter, STRAT-X sponsorship, or Connect Circle..." />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Send Request (Instant Demo)</button>
              <button type="button" className="btn btn-ghost" onClick={() => dialogRef.current?.close('cancel')}>Cancel</button>
            </div>
            <p className="form-note">Client-side hackathon prototype: submissions save locally in your browser so you can test the flow safely with no backend.</p>
          </form>
        ) : (
          <div className="connect-success">
            <div className="success-badge" aria-hidden="true"><Check size={28} /></div>
            <h2>You’re on the list!</h2>
            <p>Thanks, <strong>{name}</strong>! Your <strong>{role}</strong> request for <strong>{org}</strong> is saved locally for this Round 1 prototype.</p>
            <div className="form-actions" style={{ justifyContent: 'center' }}>
              <button type="button" className="btn btn-primary" onClick={() => dialogRef.current?.close('done')}>Back to Experience</button>
            </div>
          </div>
        )}
      </motion.div>
    </dialog>
  );
}
