import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Analytics } from '@vercel/analytics/react';

class SectionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 mt--50 rounded-4" style={{ backgroundColor: '#10151f', border: '1px solid rgba(234, 67, 53, 0.35)', color: '#ffffff' }}>
          <h5 style={{ color: '#ff8a80' }}>Unable to load this section</h5>
          <p style={{ color: '#9098a8', fontSize: '13px', margin: 0 }}>Please refresh the page or switch to another tab.</p>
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
import PersonalizationBadge from './components/PersonalizationBadge';

const HomeSection = lazy(() => import('./components/HomeSection'));
const AboutSection = lazy(() => import('./components/AboutSection'));
const ProjectsSection = lazy(() => import('./components/ProjectsSection'));
const ServicesSection = lazy(() => import('./components/ServicesSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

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
      <div id="tmp-page-content-bento">
        {/* Header Navigation */}
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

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
                        {activeTab === 'home' && <HomeSection activeTab={activeTab} setActiveTab={setActiveTab} />}
                        {activeTab === 'profile' && <AboutSection activeTab={activeTab} setActiveTab={setActiveTab} />}
                        {activeTab === 'projects' && <ProjectsSection activeTab={activeTab} />}
                        {activeTab === 'service' && <ServicesSection activeTab={activeTab} setActiveTab={setActiveTab} />}
                        {(activeTab === 'contactme' || activeTab === 'contact') && <ContactSection activeTab={activeTab} />}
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

        {/* Vercel Analytics */}
        <Analytics />
      </div>
    </PersonalizationProvider>
  );
}
