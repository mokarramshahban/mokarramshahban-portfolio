import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { usePuterConsent } from '../context/PuterConsentContext';

function PuterAIPopoverButton({ isOpen, onToggle, onClose }) {
  const { isPuterSignedIn, puterUser, signInWithPuter, signOutPuter } = usePuterConsent();
  const buttonRef = useRef(null);
  const popoverRef = useRef(null);
  const [coords, setCoords] = useState({ top: 0, right: 16 });

  useEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + 10,
        right: Math.max(12, window.innerWidth - rect.right)
      });
    };

    updatePosition();

    const handleClickOutside = (e) => {
      const clickedButton = buttonRef.current?.contains(e.target);
      const clickedPopover = popoverRef.current?.contains(e.target);
      if (!clickedButton && !clickedPopover) {
        onClose();
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [isOpen, onClose]);

  return (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      <button
        ref={buttonRef}
        type="button"
        onClick={onToggle}
        title="Puter AI"
        aria-label="Puter AI Account"
        aria-expanded={isOpen}
        className={`puter-ai-icon-btn ${isPuterSignedIn ? 'is-signed-in' : ''}`}
        style={{
          position: 'relative',
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
          cursor: 'pointer',
          padding: 0
        }}
      >
        <span aria-hidden="true">✨</span>
        {isPuterSignedIn && (
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '2px',
              right: '2px',
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: '#10b981',
              border: '1px solid #0b0f17'
            }}
          />
        )}
      </button>

      {isOpen && typeof document !== 'undefined' && createPortal(
        <div
          ref={popoverRef}
          role="dialog"
          aria-label="Puter AI Account"
          style={{
            position: 'fixed',
            top: `${coords.top}px`,
            right: `${coords.right}px`,
            width: '250px',
            maxWidth: 'calc(100vw - 24px)',
            backgroundColor: 'rgba(14, 19, 30, 0.96)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(56, 189, 248, 0.28)',
            borderRadius: '14px',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)',
            padding: '14px',
            zIndex: 10055,
            color: '#e2e8f0'
          }}
        >
          {isPuterSignedIn ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', fontWeight: '700', color: '#6ee7b7', marginBottom: '10px' }}>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block', flexShrink: 0 }} />
                <span>
                  Connected to Puter AI{puterUser?.username ? ` (${puterUser.username})` : ''}
                </span>
              </div>
              <button
                type="button"
                onClick={async () => {
                  onClose();
                  await signOutPuter();
                }}
                className="btn w-100"
                style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.14)',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  color: '#fca5a5',
                  fontSize: '12.5px',
                  fontWeight: '700',
                  borderRadius: '10px',
                  padding: '8px 12px'
                }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <p style={{ margin: '0 0 12px', fontSize: '12.5px', lineHeight: 1.45, color: '#cbd5e1' }}>
                Connect Puter AI to unlock the interactive AI assistant, project summaries, and JD skill matcher.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  signInWithPuter();
                }}
                className="btn w-100"
                style={{
                  background: 'linear-gradient(135deg, #00a3ff 0%, #0077cc 100%)',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: '12.5px',
                  fontWeight: '700',
                  borderRadius: '10px',
                  padding: '8px 12px'
                }}
              >
                Sign in with Puter AI
              </button>
            </>
          )}
        </div>,
        document.body
      )}
    </div>
  );
}

export default function Header({ activeTab, setActiveTab, onOpenTerminal }) {
  const [openPopover, setOpenPopover] = useState(null); // 'mobile' | 'desktop' | null
  const tabs = [
    { id: 'home', label: 'Home', icon: 'fa-light fa-house-chimney' },
    { id: 'profile', label: 'About', icon: 'fa-regular fa-user' },
    { id: 'projects', label: 'Projects', icon: 'fa-regular fa-code-branch' },
    { id: 'service', label: 'Services', icon: 'fa-regular fa-layer-group' },
    { id: 'contactme', label: 'Contact', icon: 'fa-regular fa-envelope' },
  ];

  return (
    <>
      {/* Mobile Top Header Bar: Provides immediate Brand Context & Quick Contact on small screens */}
      <div 
        className="mobile-top-header d-flex d-md-none justify-content-between align-items-center px-3 py-2 position-sticky top-0"
        style={{
          backgroundColor: 'rgba(15, 20, 30, 0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          zIndex: 9990,
          top: 0
        }}
      >
        <a 
          className="d-flex align-items-center gap-2" 
          href="#"
          onClick={(e) => { e.preventDefault(); setActiveTab('home'); }}
          style={{ textDecoration: 'none' }}
        >
          <div 
            className="d-flex align-items-center justify-content-center" 
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'var(--persona-gradient)',
              color: '#ffffff',
              fontWeight: '800',
              fontSize: '16px'
            }}
          >
            M
          </div>
          <span style={{ fontWeight: '700', fontSize: '16px', color: '#ffffff', letterSpacing: '-0.3px' }}>
            Mokarram <span style={{ color: 'var(--persona-accent)', transition: 'color 0.5s ease' }}>Shahban</span>
          </span>
        </a>

        <div className="d-flex align-items-center gap-2">
          <a 
            href="#"
            onClick={(e) => { 
              e.preventDefault(); 
              const btn = document.querySelector('.persona-theme-btn');
              if (btn) btn.click();
            }}
            title="Theme Settings"
            aria-label="Theme Settings"
            style={{
              backgroundColor: 'var(--persona-accent-soft)',
              border: '1px solid var(--persona-accent-border)',
              color: 'var(--persona-accent)',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '13px',
              textDecoration: 'none',
              transition: 'all 0.3s ease'
            }}
          >
            🎨
          </a>

          <button
            type="button"
            onClick={() => {
              setOpenPopover(null);
              onOpenTerminal?.();
            }}
            title="Open Terminal (~)"
            aria-label="Open Developer Terminal"
            className="terminal-trigger-btn"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              flexShrink: 0,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: '700',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
              cursor: 'pointer',
              padding: 0
            }}
          >
            &gt;_
          </button>

          <PuterAIPopoverButton
            isOpen={openPopover === 'mobile'}
            onToggle={() => setOpenPopover((prev) => (prev === 'mobile' ? null : 'mobile'))}
            onClose={() => setOpenPopover(null)}
          />
        </div>
      </div>

      {/* Main Desktop & Floating Mobile Bottom Header */}
      <header className="header-area-bentogrid">
        <nav className="navbar">
          <div className="container">
            <div className="menu-container tmponhover single-animation active">
              
              {/* Custom Modern Brand Logo */}
              <div className="logo">
                <a 
                  className="navbar-brand me-0 d-flex align-items-center gap-2" 
                  href="#"
                  onClick={(e) => { e.preventDefault(); setActiveTab('home'); }}
                  style={{ textDecoration: 'none' }}
                >
                  <div 
                    className="brand-logo-icon d-flex align-items-center justify-content-center" 
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'var(--persona-gradient)',
                      boxShadow: '0 0 15px var(--persona-accent-glow)',
                      color: '#ffffff',
                      fontWeight: '800',
                      fontSize: '18px',
                      fontFamily: "'Inter', sans-serif"
                    }}
                  >
                    M
                  </div>
                  <span style={{ 
                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", 
                    fontWeight: '700', 
                    fontSize: '20px', 
                    color: '#ffffff',
                    letterSpacing: '-0.5px'
                  }}>
                    Mokarram <span style={{ color: 'var(--persona-accent)', transition: 'color 0.5s ease' }}>Shahban</span>
                  </span>
                </a>
              </div>

              <div className="navbar-main d-flex flex-grow-1">
                <ul className="navbar-info m-auto border-none nav nav-tabs" id="myTab" role="tablist">
                  {tabs.map((tab) => (
                    <li key={tab.id} className="nav-item">
                      <a
                        className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
                        id={`${tab.id}-tab`}
                        role="tab"
                        aria-controls={tab.id}
                        aria-selected={activeTab === tab.id}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveTab(tab.id);
                        }}
                      >
                        <i className={`${tab.icon} nav-icon`}></i>
                        <span>{tab.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="header-right-info d-flex align-items-center" style={{ gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenPopover(null);
                      onOpenTerminal?.();
                    }}
                    title="Open Terminal (~)"
                    aria-label="Open Developer Terminal"
                    className="terminal-trigger-btn"
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      flexShrink: 0,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12.5px',
                      fontWeight: '700',
                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    &gt;_
                  </button>
                  <PuterAIPopoverButton
                    isOpen={openPopover === 'desktop'}
                    onToggle={() => setOpenPopover((prev) => (prev === 'desktop' ? null : 'desktop'))}
                    onClose={() => setOpenPopover(null)}
                  />
                </div>
              </div>
              <div className="tmp-light light-center-center"></div>
            </div>
          </div>
        </nav>
      </header>
      <style>{`
        .puter-ai-icon-btn {
          background-color: var(--persona-accent-soft, rgba(56, 189, 248, 0.1));
          border: 1px solid var(--persona-accent-border, rgba(56, 189, 248, 0.3));
          color: var(--persona-accent, #38bdf8);
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
        }
        .puter-ai-icon-btn.is-signed-in {
          background-color: rgba(16, 185, 129, 0.14);
          border-color: rgba(16, 185, 129, 0.45);
          box-shadow: 0 0 12px rgba(16, 185, 129, 0.25);
        }
        .puter-ai-icon-btn:hover,
        .puter-ai-icon-btn:focus-visible {
          transform: translateY(-1px);
          border-color: var(--persona-accent, #38bdf8);
          box-shadow: 0 0 16px var(--persona-accent-glow, rgba(56, 189, 248, 0.35));
          outline: none;
        }
        .terminal-trigger-btn {
          background-color: var(--persona-accent-soft, rgba(56, 189, 248, 0.1));
          border: 1px solid var(--persona-accent-border, rgba(56, 189, 248, 0.35));
          color: var(--persona-accent, #38bdf8);
          box-shadow: 0 0 12px var(--persona-accent-glow, rgba(56, 189, 248, 0.22));
          text-shadow: 0 0 8px var(--persona-accent-glow, rgba(56, 189, 248, 0.55));
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
        }
        .terminal-trigger-btn:hover,
        .terminal-trigger-btn:focus-visible {
          transform: translateY(-1px);
          background-color: var(--persona-accent-soft, rgba(56, 189, 248, 0.2));
          border-color: var(--persona-accent, #38bdf8);
          box-shadow: 0 0 18px var(--persona-accent-glow, rgba(56, 189, 248, 0.45));
          outline: none;
        }
      `}</style>
    </>
  );
}
