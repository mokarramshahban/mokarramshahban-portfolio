import React from 'react';
import { usePuterConsent } from '../context/PuterConsentContext';

export default function Header({ activeTab, setActiveTab }) {
  const { isPuterSignedIn, signOutPuter } = usePuterConsent();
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

          {isPuterSignedIn && (
            <button
              type="button"
              onClick={signOutPuter}
              title="Sign out of Puter AI"
              aria-label="Sign out of Puter AI"
              className="puter-mobile-signout-btn"
              style={{
                position: 'relative',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                color: '#6ee7b7',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                cursor: 'pointer',
                padding: 0,
                transition: 'background-color 0.2s ease, border-color 0.2s ease'
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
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
            </button>
          )}

          <a 
            href="#"
            onClick={(e) => { e.preventDefault(); setActiveTab('contactme'); }}
            style={{
              backgroundColor: 'var(--persona-accent-soft)',
              border: '1px solid var(--persona-accent-border)',
              color: 'var(--persona-accent)',
              borderRadius: '20px',
              padding: '5px 14px',
              fontSize: '12px',
              fontWeight: '600',
              textDecoration: 'none',
              transition: 'all 0.3s ease'
            }}
          >
            Let's Talk 💬
          </a>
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
                  {isPuterSignedIn && (
                    <button
                      type="button"
                      onClick={signOutPuter}
                      title="Sign out of Puter.js"
                      className="puter-header-signout-pill"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        width: 'fit-content',
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                        padding: '6px 12px',
                        fontSize: '12px',
                        fontWeight: '600',
                        borderRadius: '999px',
                        backgroundColor: 'rgba(16, 185, 129, 0.12)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        color: '#6ee7b7',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s ease, border-color 0.2s ease'
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: '#10b981',
                          display: 'inline-block'
                        }}
                      />
                      Puter AI • Sign Out
                    </button>
                  )}
                  <a 
                    className="tmp-btn hover-icon-reverse btn-border tmp-modern-button download-icon w-100 btn-md"
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveTab('contactme');
                    }}
                  >
                    <div className="icon-reverse-wrapper">
                      <span className="btn-text">Let's Talk</span>
                      <div className="btn-hack"></div>
                      <img src="assets/images/button/btg-bg.svg" alt="" className="btn-bg" />
                      <img src="assets/images/button/btg-bg-2.svg" alt="" className="btn-bg-hover" />
                      <span className="btn-icon"><i className="ffa-sharp fa-regular fa-arrow-right"></i></span>
                      <span className="btn-icon"><i className="ffa-sharp fa-regular fa-arrow-right"></i></span>
                    </div>
                  </a>
                </div>
              </div>
              <div className="tmp-light light-center-center"></div>
            </div>
          </div>
        </nav>
      </header>
      <style>{`
        .puter-header-signout-pill:hover {
          background-color: rgba(16, 185, 129, 0.22) !important;
          border-color: rgba(16, 185, 129, 0.5) !important;
        }
      `}</style>
    </>
  );
}
