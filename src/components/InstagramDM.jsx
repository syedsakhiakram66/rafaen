import { useState, useCallback } from 'react';

const IG_HANDLE = 'raafenfragrances1';
const IG_DM_URL = `https://ig.me/m/${IG_HANDLE}`;

function buildTemplate(perfume = '') {
  return [
    '🌿 RAAFÉN Order 🌿',
    '',
    'Perfume  : ' + (perfume || '_______________'),
    'Quantity : _______________',
    'Name     : _______________',
    'Phone    : _______________',
    'Address  : _______________',
    'City     : _______________',
    'Notes    : _______________',
  ].join('\n');
}

const IgIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

export function useInstagramDM() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const openModal = useCallback((perfumeName = '') => {
    setMessage(buildTemplate(perfumeName));
    setCopied(false);
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => setOpen(false), []);

  const copyMessage = useCallback(() => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(message).then(() => setCopied(true));
    } else {
      const ta = document.createElement('textarea');
      ta.value = message;
      ta.style.cssText = 'position:fixed;left:-9999px;opacity:0';
      document.body.appendChild(ta);
      ta.focus(); ta.select();
      try { document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
      setCopied(true);
    }
  }, [message]);

  return { open, message, copied, openModal, closeModal, copyMessage };
}

export default function InstagramDM({ dmState }) {
  const { open, message, copied, closeModal, copyMessage } = dmState;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) closeModal();
  };

  return (
    <>
      {/* FAB Button */}
      <button
        className="ig-fab"
        onClick={() => dmState.openModal()}
        aria-label="Message us on Instagram"
        title="Order via Instagram"
        style={{ cursor: 'none' }}
      >
        <IgIcon size={28} />
      </button>

      {/* Modal */}
      <div
        className={`dm-overlay${open ? ' dm-overlay--open' : ''}`}
        onClick={handleOverlayClick}
      >
        <div className="dm-box">
          <button className="dm-close" onClick={closeModal}>✕</button>
          <div className="dm-title">Instagram DM Order</div>
          <div className="dm-sub">Ready to send to @{IG_HANDLE}</div>
          <div className="dm-steps">
            <div className="dm-step"><div className="dm-step-num">1</div>Copy message</div>
            <div className="dm-step"><div className="dm-step-num">2</div>Open DM</div>
            <div className="dm-step"><div className="dm-step-num">3</div>Paste &amp; send</div>
          </div>
          <textarea className="dm-msg" value={message} readOnly />
          <div className="dm-actions">
            <button
              className={`dm-copy-btn${copied ? ' dm-copy-btn--copied' : ''}`}
              onClick={copyMessage}
            >
              {copied ? '✅ Copied!' : '📋 Copy Message'}
            </button>
            <button
              className="dm-open-btn"
              onClick={() => window.open(IG_DM_URL, '_blank', 'noopener,noreferrer')}
            >
              <IgIcon size={16} />
              Open DM
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
