import React, { useEffect } from 'react';

export default function PuterConsentModal({ isOpen, onAccept, onCancel, onReadPrivacy }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="puter-consent-title"
      onClick={onCancel}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        backgroundColor: 'rgba(6, 10, 18, 0.78)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '480px',
          backgroundColor: '#10151f',
          borderRadius: '20px',
          border: '1px solid rgba(0, 163, 255, 0.35)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65), 0 0 32px rgba(0, 163, 255, 0.14)',
          padding: '26px',
          color: '#ffffff'
        }}
      >
        {/* Header */}
        <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
          <div className="d-flex align-items-center gap-2">
            <span
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: 'rgba(0, 163, 255, 0.14)',
                border: '1px solid rgba(0, 163, 255, 0.35)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#00a3ff',
                fontSize: '16px',
                flexShrink: 0
              }}
            >
              <i className="fa-solid fa-shield-halved"></i>
            </span>
            <div>
              <h5
                id="puter-consent-title"
                style={{ margin: 0, fontSize: '17px', fontWeight: '800', color: '#ffffff' }}
              >
                Third-Party AI Sign-In (Puter.js)
              </h5>
              <span style={{ fontSize: '12px', color: '#8f9bb3' }}>
                Optional client-side AI feature
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#8f9bb3',
              fontSize: '18px',
              lineHeight: 1,
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Body */}
        <div className="d-flex flex-column gap-2" style={{ fontSize: '13.5px', lineHeight: '1.55', color: '#c4cddb' }}>
          <p style={{ margin: 0 }}>
            This AI feature runs via <strong style={{ color: '#ffffff' }}>Puter.js</strong>, a third-party client-side AI service.
          </p>
          <p style={{ margin: 0 }}>
            Puter.js handles AI requests directly from your browser and may open a Puter sign-in prompt to authorize free AI usage.
          </p>
          <div
            style={{
              marginTop: '6px',
              padding: '12px 14px',
              borderRadius: '12px',
              backgroundColor: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.28)',
              color: '#d1fae5',
              fontSize: '13px'
            }}
          >
            <i className="fa-solid fa-lock me-2" style={{ color: '#10b981' }}></i>
            This portfolio <strong>does not collect, access, or store</strong> your login credentials. Authentication is handled independently by Puter.
          </div>
        </div>

        {/* Privacy Policy Link */}
        <div className="mt-3">
          <button
            type="button"
            onClick={onReadPrivacy}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              color: '#00a3ff',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            Read Privacy Policy
          </button>
        </div>

        {/* Actions */}
        <div className="d-flex flex-column flex-sm-row gap-2 mt-4">
          <button
            type="button"
            onClick={onAccept}
            className="btn flex-grow-1"
            style={{
              background: 'linear-gradient(135deg, #00a3ff 0%, #0077cc 100%)',
              color: '#ffffff',
              fontWeight: '700',
              fontSize: '13.5px',
              borderRadius: '12px',
              padding: '10px 16px',
              border: 'none'
            }}
          >
            Continue with Puter AI
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn flex-grow-1"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              color: '#cbd5e1',
              fontWeight: '600',
              fontSize: '13.5px',
              borderRadius: '12px',
              padding: '10px 16px',
              border: '1px solid rgba(255, 255, 255, 0.12)'
            }}
          >
            Cancel / Use Local Mode
          </button>
        </div>
      </div>
    </div>
  );
}
