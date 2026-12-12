import React, { useState, useEffect } from 'react';
import projectsData from '../data/projects.json';
import { getProjectArchitecture } from '../data/projectArchitectures';
import ArchitectureDiagram from './ArchitectureDiagram';
import GitHubActivityPulse from './GitHubActivityPulse';
import ProjectRecommendations from './ProjectRecommendations.jsx';
import { usePersonalization } from '../context/PersonalizationContext';
import { sortProjectsByPersona } from '../utils/personaEngine';

export default function ProjectsSection({ activeTab }) {
  const { trackInteraction, trackInterest, themeConfig } = usePersonalization();
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArchProject, setSelectedArchProject] = useState(null);

  useEffect(() => {
    const handleOpenArch = (e) => {
      const targetName = String(e.detail || '').toLowerCase();
      if (!targetName) return;
      const match = projectsData.find((p) => p.name.toLowerCase() === targetName);
      if (match) {
        const isSys = /schedaro/i.test(match.name);
        trackInterest(isSys ? 'systems' : 'fullstack', 3, `Inspected ${match.name} Architecture`);
        setSelectedArchProject(match);
      }
    };
    window.addEventListener('open-project-architecture', handleOpenArch);
    return () => window.removeEventListener('open-project-architecture', handleOpenArch);
  }, [trackInterest]);


  // Curate high-impact tech tags for dropdown filtering
  const featuredTags = ['All', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Full Stack', 'Tailwind CSS', 'REST API', 'Socket.io', 'UI/UX Design'];
  const extraTags = [...new Set(projectsData.flatMap(p => (p.tags || []).map(t => (t === 'React 19' || t === 'ReactJS' || t === 'React') ? 'React.js' : t)))].filter(t => !featuredTags.includes(t));
  const allTags = [...featuredTags, ...extraTags];

  // Filter projects by tag and search query with normalized matching
  const filteredProjects = projectsData.filter(project => {
    const projTags = (project.tags || []).map(t => (t === 'React 19' || t === 'ReactJS' || t === 'React') ? 'React.js' : t);
    const projLang = (project.language === 'React 19' || project.language === 'React') ? 'React.js' : project.language;
    const matchesTag = selectedTag === 'All' || projTags.includes(selectedTag) || projLang === selectedTag;

    const rawSearch = searchQuery.trim().toLowerCase();
    const cleanSearch = rawSearch.replace(/[^a-z0-9]/g, '');

    const searchableText = [
      project.name,
      project.summary,
      project.highlight,
      project.language,
      ...(project.tags || []),
      ...(projTags || [])
    ].filter(Boolean).join(' ').toLowerCase();

    const cleanSearchable = searchableText.replace(/[^a-z0-9]/g, '');

    const matchesSearch = rawSearch === '' || 
      searchableText.includes(rawSearch) || 
      cleanSearchable.includes(cleanSearch);

    return matchesTag && matchesSearch;
  });

  // Re-sort filtered results according to the detected persona's preference weights
  const personaSortedProjects = themeConfig
    ? sortProjectsByPersona(filteredProjects, themeConfig.sortWeights)
    : filteredProjects;

  return (
    <div className={`tab-pane fade pl--30 pl_md--10 pl_sm--10 ${activeTab === 'projects' ? 'show active' : ''}`} id="projects" role="tabpanel">
      <div className="personal-portfolio-right-inner-wrapper mt--50 about-tab in-bentogrid">
        
        {/* Banner Section */}
        <div className="banner-personal-portfolio tmponhover paralax-image tmp-card-body with-bento-about-banner tmp-profile-card position-relative mb--30 pb--40 pt--30">
          <div className="section-header text-center">
            <h4 className="subtitle theme-gradient mb-2">
              <i className="fa-solid fa-code-branch me-2"></i> OPEN SOURCE REPOSITORIES
            </h4>
            <h1 style={{ fontSize: '28px' }}>
              🤖 AI-Summarized <strong><span className="theme-gradient">GitHub Projects</span></strong>
            </h1>
            <p className="description" style={{ color: '#a0a5b5', maxWidth: '650px', margin: '0 auto 20px auto' }}>
              Explore my public repositories with AI-generated summaries, key technical highlights, and auto-extracted topics powered by Puter.js AI (Claude 3.5 Sonnet).
            </p>

            {/* Single-Line Controls: Search Bar + Technology Dropdown Select */}
            <div className="d-flex flex-column flex-sm-row gap-3 align-items-center justify-content-between mt-4">
              
              {/* Search Bar */}
              <div className="flex-grow-1 w-100 position-relative">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search projects or tech stack (e.g. React, Node, MongoDB)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '12px',
                    color: '#ffffff',
                    padding: '10px 16px 10px 42px',
                    fontSize: '14px',
                    height: '46px',
                    outline: 'none',
                    boxShadow: 'none'
                  }}
                />
                <i className="fa-regular fa-magnifying-glass position-absolute" style={{ left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#808595' }}></i>
              </div>

              {/* Single-Line Tech Stack Dropdown */}
              <div className="position-relative w-100 w-sm-auto" style={{ minWidth: '210px' }}>
                <select
                  className="form-select"
                  value={selectedTag}
                  onChange={(e) => {
                    const tag = e.target.value;
                    setSelectedTag(tag);
                    if (tag !== 'All') trackInteraction(tag);
                  }}
                  style={{
                    backgroundColor: '#141821',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px',
                    color: 'var(--persona-accent, #00a3ff)',
                    fontWeight: '600',
                    padding: '10px 36px 10px 16px',
                    fontSize: '14px',
                    height: '46px',
                    cursor: 'pointer',
                    outline: 'none',
                    boxShadow: 'none',
                    appearance: 'none',
                    WebkitAppearance: 'none',
                    MozAppearance: 'none'
                  }}
                >
                  {allTags.map((tag) => (
                    <option key={tag} value={tag} style={{ backgroundColor: '#141821', color: '#ffffff', padding: '10px' }}>
                      {tag === 'All' ? '⚡ Tech Stack: All Projects' : `⚡ Tech: ${tag}`}
                    </option>
                  ))}
                </select>
                <i 
                  className="fa-regular fa-chevron-down position-absolute" 
                  style={{ 
                    right: '16px', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    color: 'var(--persona-accent, #00a3ff)', 
                    pointerEvents: 'none',
                    fontSize: '12px'
                  }}
                ></i>
              </div>

            </div>
          </div>
          <div className="tmp-light light-left"></div>
        </div>

        {/* Projects Area using exact template service hover glow card structure */}
        <div className="tmp-service-area mb-4 banner-personal-portfolio signle-section">
          {/* Live GitHub Activity Pulse */}
          <GitHubActivityPulse />

          <div className="row g-4 service-wrapper animation-action-3">
            {personaSortedProjects.length === 0 ? (
              <div className="col-12 text-center py-5">
                <p style={{ color: '#a0a5b5', fontSize: '16px' }}>No projects match your search query or selected filter.</p>
                <button 
                  onClick={() => { setSelectedTag('All'); setSearchQuery(''); }}
                  style={{
                    backgroundColor: 'var(--persona-accent-soft, rgba(0, 163, 255, 0.15))',
                    border: '1px solid rgba(0, 163, 255, 0.4)',
                    color: 'var(--persona-accent, #00a3ff)',
                    borderRadius: '8px',
                    padding: '6px 16px',
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              personaSortedProjects.map((project, index) => (
                <div key={project.name || index} className="col-xl-6 col-lg-6 col-md-6 col-sm-6 col-12">
                  <div className="service service__style--1 bg-color-card service-narrow radius tmp-border-none tmponhover single-animation h-100 d-flex flex-column justify-content-between p-4 text-start">
                    <div>
                      {/* Header: Name & Language Badge */}
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h4 className="title w-600 mb-1" style={{ fontSize: '18px', color: '#ffffff' }}>
                            {project.name}
                          </h4>
                          <div className="d-flex align-items-center gap-2">
                            <span 
                              style={{ 
                                fontSize: '11px', 
                                fontWeight: '600', 
                                padding: '2px 8px', 
                                borderRadius: '6px', 
                                backgroundColor: 'var(--persona-accent-soft, rgba(0, 163, 255, 0.15))', 
                                color: 'var(--persona-accent, #00a3ff)' 
                              }}
                            >
                              {project.language || 'Code'}
                            </span>
                            {project.lastUpdated && (
                              <span style={{ fontSize: '11px', color: '#707585' }}>
                                Updated {new Date(project.lastUpdated).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                        </div>

                        {project.isPrivate || !project.repoUrl ? (
                          <span
                            className="d-flex align-items-center justify-content-center"
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '10px',
                              backgroundColor: 'rgba(245, 158, 11, 0.1)',
                              border: '1px solid rgba(245, 158, 11, 0.25)',
                              color: '#fbbf24',
                              fontSize: '14px',
                              cursor: 'default'
                            }}
                            title="Private Repository"
                          >
                            <i className="fa-solid fa-lock"></i>
                          </span>
                        ) : (
                          <a 
                            href={project.repoUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn-github-link d-flex align-items-center justify-content-center"
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '10px',
                              backgroundColor: 'rgba(255, 255, 255, 0.08)',
                              color: '#ffffff',
                              textDecoration: 'none',
                              fontSize: '16px',
                              transition: 'all 0.3s ease'
                            }}
                            title="View on GitHub"
                          >
                            <i className="fa-brands fa-github"></i>
                          </a>
                        )}
                      </div>

                      {/* AI Summary */}
                      <p className="description mb-3" style={{ fontSize: '14px', lineHeight: '1.6', color: '#a0a8b6' }}>
                        {project.summary}
                      </p>

                      {/* Key Highlight */}
                      {project.highlight && (
                        <div 
                          className="p-3 mb-3" 
                          style={{ 
                            backgroundColor: 'var(--persona-accent-soft, rgba(0, 163, 255, 0.05))', 
                            borderLeft: '3px solid #00a3ff',
                            borderRadius: '0 8px 8px 0'
                          }}
                        >
                          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--persona-accent, #00a3ff)', fontWeight: '700', display: 'block', marginBottom: '4px' }}>
                            💡 Key Takeaway / Highlight
                          </span>
                          <p style={{ color: '#d0d5e5', fontSize: '13px', margin: 0, fontStyle: 'italic' }}>
                            "{project.highlight}"
                          </p>
                        </div>
                      )}

                      {/* Tech Tags */}
                      <div className="d-flex flex-wrap gap-1 mb-3">
                        {project.tags && project.tags.map((tag, tIdx) => (
                          <span 
                            key={tIdx} 
                            onClick={() => { setSelectedTag(tag); trackInteraction(tag); }}
                            style={{ 
                              fontSize: '11px', 
                              color: '#808595', 
                              backgroundColor: 'rgba(255, 255, 255, 0.04)',
                              padding: '3px 8px',
                              borderRadius: '6px',
                              cursor: 'pointer'
                            }}
                            title={`Filter by ${tag}`}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Learn More / View Project Action Button */}
                    <div className="discover-btn mt-2 d-flex flex-column gap-2">
                      {getProjectArchitecture(project) && (
                        <button
                          type="button"
                          onClick={() => {
                            const isSys = /schedaro/i.test(project.name);
                            trackInterest(isSys ? 'systems' : 'fullstack', 3, `Inspected ${project.name} Architecture`);
                            setSelectedArchProject(project);
                          }}
                          className="w-100 d-inline-flex align-items-center justify-content-center gap-2 py-2"
                          style={{
                            backgroundColor: 'var(--persona-accent-soft, rgba(56, 189, 248, 0.12))',
                            border: '1px solid var(--persona-accent-border, rgba(56, 189, 248, 0.35))',
                            borderRadius: '10px',
                            color: 'var(--persona-accent, #38bdf8)',
                            fontWeight: '700',
                            fontSize: '13px',
                            cursor: 'pointer'
                          }}
                        >
                          <span>⚡ View Architecture</span>
                        </button>
                      )}
                      {project.isPrivate || !project.repoUrl ? (
                        <div
                          className="w-100 d-inline-flex align-items-center justify-content-center gap-2 py-2"
                          style={{
                            backgroundColor: 'rgba(148, 163, 184, 0.08)',
                            border: '1px solid rgba(245, 158, 11, 0.25)',
                            borderRadius: '10px',
                            color: '#cbd5e1',
                            fontWeight: '600',
                            fontSize: '13px',
                            cursor: 'default'
                          }}
                        >
                          <span>🔒 Private Repository</span>
                        </div>
                      ) : (
                        <a 
                          className="tmp-btn hover-icon-reverse btn-border btn-sm tmp-modern-button download-icon w-100" 
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <div className="icon-reverse-wrapper">
                            <span className="btn-text">View Repository</span>
                            <div className="btn-hack"></div>
                            <img src="assets/images/button/btg-bg.svg" alt="" className="btn-bg" />
                            <img src="assets/images/button/btg-bg-2.svg" alt="" className="btn-bg-hover" />
                            <span className="btn-icon"><i className="fa-sharp fa-regular fa-arrow-right"></i></span>
                            <span className="btn-icon"><i className="fa-sharp fa-regular fa-arrow-right"></i></span>
                          </div>
                        </a>
                      )}
                    </div>

                    {/* Template Hover Spotlight Light */}
                    <div className="tmp-light light-left"></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Smart Project Recommendation Matrix Section */}
        <ProjectRecommendations 
          currentProjectId={selectedTag !== 'All' ? selectedTag : 'mokarramshahban-portfolio'}
          onSelectProject={(proj) => {
            if (proj.repoUrl) {
              window.open(proj.repoUrl, '_blank', 'noopener,noreferrer');
            }
          }}
        />

      </div>
      {/* Project Architecture Detail Modal */}
      {selectedArchProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedArchProject.name} Architecture`}
          onClick={() => setSelectedArchProject(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10055,
            backgroundColor: 'rgba(6, 10, 18, 0.8)',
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
              maxWidth: '760px',
              maxHeight: '88vh',
              overflowY: 'auto',
              backgroundColor: '#10151f',
              borderRadius: '18px',
              border: '1px solid var(--persona-accent-border, rgba(56, 189, 248, 0.3))',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7)',
              padding: '24px',
              color: '#ffffff'
            }}
          >
            <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
              <div>
                <h5 style={{ margin: 0, fontSize: '20px', fontWeight: '800', color: '#ffffff' }}>
                  {selectedArchProject.name}
                </h5>
                <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#94a3b8' }}>
                  {selectedArchProject.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArchProject(null)}
                aria-label="Close architecture modal"
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  color: '#cbd5e1',
                  flexShrink: 0,
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                ×
              </button>
            </div>

            <ArchitectureDiagram architecture={getProjectArchitecture(selectedArchProject)} />
          </div>
        </div>
      )}
    </div>
  );
}
