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
          width: 'calc(100% - 32px)',
          maxWidth: '480px',
          backgroundColor: '#10151f',
          borderRadius: '16px',
          border: '1px solid rgba(56, 189, 248, 0.28)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65), 0 0 32px rgba(56, 189, 248, 0.12)',
          padding: '24px',
          color: '#ffffff'
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '12px',
            width: '100%',
            marginBottom: '16px'
          }}
        >
          <div
            style={{
              flex: 1,
              minWidth: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: 'rgba(56, 189, 248, 0.12)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#38bdf8',
                flexShrink: 0
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>

            <div style={{ minWidth: 0 }}>
              <h5
                id="puter-consent-title"
                style={{
                  margin: 0,
                  fontSize: '18px',
                  fontWeight: '700',
                  lineHeight: 1.3,
                  color: '#ffffff'
                }}
              >
                Third-Party AI Sign-In (Puter.js)
              </h5>
              <div
                style={{
                  fontSize: '13px',
                  color: '#94a3b8',
                  lineHeight: 1.35,
                  marginTop: '2px'
                }}
              >
                Optional client-side AI feature
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            className="puter-modal-close-btn"
            style={{
              flexShrink: 0,
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#94a3b8',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              padding: 0,
              transition: 'background-color 0.2s ease, color 0.2s ease'
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div style={{ fontSize: '14px', lineHeight: 1.55, color: '#cbd5e1' }}>
          <p style={{ margin: '0 0 12px' }}>
            This AI feature runs via <strong style={{ color: '#ffffff' }}>Puter.js</strong>, a third-party client-side AI service.
          </p>
          <p style={{ margin: '0 0 12px' }}>
            Puter.js handles AI requests directly from your browser and may open a Puter sign-in prompt to authorize free AI usage.
          </p>
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '10px',
              backgroundColor: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.26)',
              color: '#d1fae5',
              fontSize: '13px',
              lineHeight: 1.45,
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px'
            }}
          >
            <span aria-hidden="true" style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </span>
            <span>
              This portfolio <strong>does not collect, access, or store</strong> your login credentials. Authentication is handled independently by Puter.
            </span>
          </div>
        </div>

        {/* Privacy Policy Link */}
        <div style={{ marginTop: '14px', textAlign: 'center' }}>
          <button
            type="button"
            onClick={onReadPrivacy}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              color: '#38bdf8',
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
        <div className="d-flex flex-column flex-sm-row gap-2" style={{ marginTop: '18px' }}>
          <button
            type="button"
            onClick={onAccept}
            className="btn flex-grow-1"
            style={{
              background: 'linear-gradient(135deg, #00a3ff 0%, #0077cc 100%)',
              color: '#ffffff',
              fontWeight: '700',
              fontSize: '14px',
              borderRadius: '10px',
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
              fontSize: '14px',
              borderRadius: '10px',
              padding: '10px 16px',
              border: '1px solid rgba(255, 255, 255, 0.12)'
            }}
          >
            Cancel / Use Local Mode
          </button>
        </div>
      </div>

      <style>{`
        .puter-modal-close-btn:hover {
          background-color: rgba(255, 255, 255, 0.12) !important;
          color: #ffffff !important;
        }
      `}</style>
    </div>
  );
}
