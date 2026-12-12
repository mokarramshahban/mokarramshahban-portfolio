import React, { useState } from 'react';
import { usePuterConsent } from '../context/PuterConsentContext';

export default function PrivacyPolicySection({ setActiveTab }) {
  const { isPuterSignedIn, puterUser, signOutPuter } = usePuterConsent();
  const [resetMessage, setResetMessage] = useState('');
  const [signOutMessage, setSignOutMessage] = useState('');

  const handleSignOut = async () => {
    await signOutPuter();
    setSignOutMessage('Signed out of Puter.js.');
  };

  const handleResetConsentAndCache = () => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem('puter_ai_consent');
        const keysToRemove = [];
        for (let i = 0; i < window.localStorage.length; i++) {
          const key = window.localStorage.key(i);
          if (key && key.startsWith('ai_cache_')) {
            keysToRemove.push(key);
          }
        }
        keysToRemove.forEach((key) => window.localStorage.removeItem(key));
      }
      setResetMessage('AI consent preference and cached AI responses have been cleared from this browser.');
    } catch {
      setResetMessage('Unable to access browser storage in this context.');
    }
  };

  return (
    <div className="tab-pane fade show active" id="v-pills-privacy" role="tabpanel">
      <div
        className="banner-personal-portfolio signle-section p-4 p-md-5"
        style={{
          backgroundColor: '#10151f',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)'
        }}
      >
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
          <div>
            <h4 className="subtitle theme-gradient m-0" style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '1px' }}>
              <i className="fa-solid fa-shield-halved me-2" style={{ color: '#00a3ff' }}></i> TRANSPARENCY &amp; PRIVACY
            </h4>
            <h2 style={{ fontSize: '26px', color: '#ffffff', fontWeight: '800', margin: '4px 0 0 0' }}>
              Privacy <span style={{ color: '#00a3ff' }}>Policy</span>
            </h2>
          </div>

          {setActiveTab && (
            <button
              type="button"
              onClick={() => setActiveTab('home')}
              className="btn btn-sm"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#cbd5e1',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '10px',
                padding: '7px 14px',
                fontSize: '12.5px',
                fontWeight: '600'
              }}
            >
              <i className="fa-solid fa-arrow-left me-2"></i>Back to Home
            </button>
          )}
        </div>

        <div className="d-flex flex-column gap-3" style={{ color: '#c4cddb', fontSize: '14px', lineHeight: '1.65' }}>
          <div
            className="p-3 p-md-4"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.07)'
            }}
          >
            <h5 style={{ color: '#ffffff', fontSize: '16px', fontWeight: '700', marginBottom: '8px' }}>
              1. Optional Third-Party AI (Puter.js)
            </h5>
            <p style={{ margin: 0 }}>
              Interactive AI features on this portfolio—such as the AI Chat Assistant, Job Description Skill Matcher, and AI Project Recommendations—are powered by <strong>Puter.js</strong>, a third-party client-side AI service. Using Puter.js is completely optional and your choice. The core portfolio, including all projects, skills, and local fallback modes, works without signing in.
            </p>
          </div>

          <div
            className="p-3 p-md-4"
            style={{
              backgroundColor: 'rgba(16, 185, 129, 0.06)',
              borderRadius: '16px',
              border: '1px solid rgba(16, 185, 129, 0.22)'
            }}
          >
            <h5 style={{ color: '#ffffff', fontSize: '16px', fontWeight: '700', marginBottom: '8px' }}>
              2. No Credential Storage
            </h5>
            <p style={{ margin: 0 }}>
              This portfolio <strong>does not collect, view, or store</strong> any Puter login details, passwords, tokens, or account data. All authentication and AI session handling are managed independently by Puter directly in your browser under Puter&apos;s own terms and privacy policy.
            </p>

            <div className="mt-3 d-flex flex-wrap align-items-center gap-3">
              <span
                style={{
                  fontSize: '12.5px',
                  fontWeight: '600',
                  color: isPuterSignedIn ? '#10b981' : '#94a3b8',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: isPuterSignedIn ? '#10b981' : '#64748b',
                    display: 'inline-block'
                  }}
                />
                {isPuterSignedIn
                  ? `Connected to Puter.js${puterUser?.username ? ` (${puterUser.username})` : ''}`
                  : 'Not signed in'}
              </span>

              {isPuterSignedIn && (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="btn btn-sm"
                  style={{
                    backgroundColor: 'rgba(239, 68, 68, 0.14)',
                    color: '#fca5a5',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    borderRadius: '10px',
                    padding: '6px 12px',
                    fontSize: '12.5px',
                    fontWeight: '700'
                  }}
                >
                  Sign Out of Puter
                </button>
              )}

              {signOutMessage && (
                <span style={{ fontSize: '12.5px', color: '#10b981', fontWeight: '600' }}>
                  {signOutMessage}
                </span>
              )}
            </div>
          </div>

          <div
            className="p-3 p-md-4"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.07)'
            }}
          >
            <h5 style={{ color: '#ffffff', fontSize: '16px', fontWeight: '700', marginBottom: '8px' }}>
              3. Local Browser Storage (<code>localStorage</code>)
            </h5>
            <p style={{ margin: 0 }}>
              Browser <code>localStorage</code> is used strictly on your own device to cache AI responses, remember your Puter AI consent preference, and personalize your viewing session. This data is never sent to any private backend and can be cleared at any time from your browser settings or using the button below.
            </p>

            <div className="mt-3 d-flex flex-wrap align-items-center gap-3">
              <button
                type="button"
                onClick={handleResetConsentAndCache}
                className="btn btn-sm"
                style={{
                  backgroundColor: 'rgba(0, 163, 255, 0.14)',
                  color: '#00a3ff',
                  border: '1px solid rgba(0, 163, 255, 0.35)',
                  borderRadius: '10px',
                  padding: '8px 14px',
                  fontSize: '12.5px',
                  fontWeight: '700'
                }}
              >
                <i className="fa-solid fa-rotate-left me-2"></i>Reset AI Consent &amp; Cache
              </button>
              {resetMessage && (
                <span style={{ fontSize: '12.5px', color: '#10b981', fontWeight: '600' }}>
                  {resetMessage}
                </span>
              )}
            </div>
          </div>

          <div
            className="p-3 p-md-4"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.07)'
            }}
          >
            <h5 style={{ color: '#ffffff', fontSize: '16px', fontWeight: '700', marginBottom: '8px' }}>
              4. General Privacy
            </h5>
            <p style={{ margin: 0 }}>
              No invasive tracking, fingerprinting, or personal data selling takes place on this site.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
