import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Analytics } from '@vercel/analytics/react';

class SectionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || '' };
  }
  componentDidCatch(error, info) {
    console.error('SectionErrorBoundary caught:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 mt--50 rounded-4" style={{ backgroundColor: '#10151f', border: '1px solid rgba(234, 67, 53, 0.35)', color: '#ffffff' }}>
          <h5 style={{ color: '#ff8a80' }}>Unable to load this section</h5>
          <p style={{ color: '#9098a8', fontSize: '13px', margin: 0 }}>Please refresh the page or switch to another tab.</p>
          {import.meta.env.DEV && this.state.errorMessage && (
            <pre style={{ color: '#fca5a5', fontSize: '11.5px', marginTop: '8px', whiteSpace: 'pre-wrap' }}>
              {this.state.errorMessage}
            </pre>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
import Header from './components/Header';
import ProfileSidebar from './components/ProfileSidebar';
import PageSkeleton from './components/PageSkeleton';
import Modals from './components/Modals';
import ChatWidget from './components/ChatWidget';
import { PersonalizationProvider } from './context/PersonalizationContext';
import { PuterConsentProvider } from './context/PuterConsentContext';
import PersonalizationBadge from './components/PersonalizationBadge';
import MiniTerminal from './components/MiniTerminal';
import CommandPalette from './components/CommandPalette';

const HomeSection = lazy(() => import('./components/HomeSection'));
const AboutSection = lazy(() => import('./components/AboutSection'));
const ProjectsSection = lazy(() => import('./components/ProjectsSection'));
const ServicesSection = lazy(() => import('./components/ServicesSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const PrivacyPolicySection = lazy(() => import('./components/PrivacyPolicySection'));

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  const openTerminal = () => {
    setIsPaletteOpen(false);
    setIsTerminalOpen(true);
  };

  const toggleTerminal = () => {
    setIsPaletteOpen(false);
    setIsTerminalOpen((prev) => !prev);
  };

  const openPalette = () => {
    setIsTerminalOpen(false);
    setIsPaletteOpen(true);
  };

  const togglePalette = () => {
    setIsTerminalOpen(false);
    setIsPaletteOpen((prev) => !prev);
  };

  // Scroll to top whenever activeTab changes
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const mainContainer = document.querySelector('.main-page-content');
    if (mainContainer) mainContainer.scrollTop = 0;
  }, [activeTab]);

  return (
    <PersonalizationProvider>
      <PuterConsentProvider onOpenPrivacyPolicy={() => setActiveTab('privacy')}>
      <div id="tmp-page-content-bento">
        {/* Header Navigation */}
        <Header activeTab={activeTab} setActiveTab={setActiveTab} onOpenTerminal={openTerminal} />

        {/* Main Content Body */}
        <div className="main-page-content" style={{ paddingTop: '8px' }}>
          <div className="tab-content" id="myTabContent">
            <div className="main-demo-front">
              <div className="container">
                <div className="row g-4">
                  {/* Left Profile Sidebar Card */}
                  <ProfileSidebar setActiveTab={setActiveTab} activeTab={activeTab} />

                  {/* Right Tab Content Container */}
                  <div className="col-xl-8 tab-content">
                    <SectionErrorBoundary key={activeTab}>
                      <Suspense fallback={<PageSkeleton variant={activeTab} />}>
                        {activeTab === 'home' && (
                          <HomeSection
                            activeTab={activeTab}
                            setActiveTab={setActiveTab}
                            onOpenPalette={openPalette}
                            onOpenTerminal={openTerminal}
                          />
                        )}
                        {activeTab === 'profile' && <AboutSection activeTab={activeTab} setActiveTab={setActiveTab} />}
                        {activeTab === 'projects' && <ProjectsSection activeTab={activeTab} />}
                        {activeTab === 'service' && <ServicesSection activeTab={activeTab} setActiveTab={setActiveTab} />}
                        {(activeTab === 'contactme' || activeTab === 'contact') && <ContactSection activeTab={activeTab} />}
                        {activeTab === 'privacy' && <PrivacyPolicySection setActiveTab={setActiveTab} />}
                      </Suspense>
                    </SectionErrorBoundary>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating AI Chat Assistant */}
        <ChatWidget />

        {/* Adaptive Persona Badge (appears after 2+ interactions) */}
        <PersonalizationBadge />

        {/* Popup Modals */}
        <Modals />

        {/* Subtle Footer with Privacy Policy Link */}
        <footer
          className="container py-3"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            fontSize: '12.5px',
            color: '#7c8598'
          }}
        >
          <span>© {new Date().getFullYear()} Mokarram Shahban</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              width: 'auto',
              color: activeTab === 'privacy' ? '#00a3ff' : '#9098a8',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: '12.5px'
            }}
          >
            Privacy Policy
          </button>
        </footer>

        {/* Interactive Developer Mini-Terminal (~ / `) */}
        <MiniTerminal
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
          onToggle={toggleTerminal}
          setActiveTab={setActiveTab}
        />

        {/* Raycast/Linear-Style Command Palette (Ctrl+K / Cmd+K) */}
        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onToggle={togglePalette}
          setActiveTab={setActiveTab}
          onOpenTerminal={openTerminal}
        />

        {/* Vercel Analytics */}
        <Analytics />
      </div>
      </PuterConsentProvider>
    </PersonalizationProvider>
  );
}
