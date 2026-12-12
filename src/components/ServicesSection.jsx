import React, { useState } from 'react';
import { usePersonalization } from '../context/PersonalizationContext';
import '../styles/ServicesSection.css';

const CAPABILITIES = [
  {
    id: 'ai',
    category: 'ai',
    title: 'AI & RAG Systems',
    sub: 'LLMs · pgvector',
    badge: 'LLMS & PGVECTOR',
    desc: 'Production-ready RAG document Q&A pipelines with ingestion, semantic search, and output validation.',
    proof: 'Proof: Built pgvector RAG Q&A pipelines at Vizva Consultancy Services.',
    deliverables: [
      'End-to-end document ingestion & pgvector retrieval',
      'Structured JSON output checks to reduce hallucinations',
      'Client-side caching & fallback strategies for reliability'
    ],
    tags: ['Python', 'LLMs', 'RAG', 'pgvector', 'OpenAI API', 'Embeddings']
  },
  {
    id: 'systems',
    category: 'systems',
    title: 'Backend & Distributed APIs',
    sub: 'Python · Java · Kafka',
    badge: 'SYSTEMS & APIS',
    desc: 'High-throughput REST APIs, event-driven services, and containerized backend architectures.',
    proof: 'Proof: Engineered Schedaro FastAPI + Rust scheduling engine with PostgreSQL.',
    deliverables: [
      'Zero-downtime Dockerized APIs & RBAC auth',
      'Relational & NoSQL schema design with ACID guarantees',
      'Event-driven pipelines with Apache Kafka & CI/CD'
    ],
    tags: ['FastAPI', 'Rust', 'Java', 'Node.js', 'Kafka', 'PostgreSQL', 'Docker']
  },
  {
    id: 'fullstack',
    category: 'fullstack',
    title: 'Full-Stack Web Apps',
    sub: 'React · TypeScript · Node',
    badge: 'END-TO-END DELIVERY',
    desc: 'Responsive full-stack web applications and internal developer dashboards built for speed and maintainability.',
    proof: 'Proof: Shipped DevTinder social platform & multi-institution React portals.',
    deliverables: [
      'Type-safe React + TypeScript component architecture',
      'RESTful API integration with JWT / session auth',
      'Automated unit & integration testing with Jest'
    ],
    tags: ['React', 'TypeScript', 'Redux Toolkit', 'Node.js', 'MongoDB', 'Jest']
  },
  {
    id: 'ui',
    category: 'ui',
    title: 'UI/UX & Performance Audits',
    sub: 'WCAG · Core Web Vitals',
    badge: 'AUDITS & VITALS',
    desc: 'Deep-dive accessibility, responsive layout, and Core Web Vitals optimization for high-traffic web portals.',
    proof: 'Proof: Conducted 2 Government Department UX & accessibility audits.',
    deliverables: [
      'WCAG accessibility compliance & keyboard navigation fixes',
      '15% – 40% speed gains via bundle splitting & asset tuning',
      'Clean responsive Bento & mobile-first layout polish'
    ],
    tags: ['Core Web Vitals', 'WCAG', 'Vite', 'Tailwind CSS', 'Lighthouse']
  }
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    desc: 'Mapping system requirements, database schemas, and performance/UI baselines before writing code.'
  },
  {
    step: '02',
    title: 'Iterative Build',
    desc: 'Shipping modular React/TypeScript UIs and FastAPI/Node.js services in clean, testable increments.'
  },
  {
    step: '03',
    title: 'Testing & Hardening',
    desc: 'Profiling Core Web Vitals, validating API contracts, and tightening auth and error recovery.'
  },
  {
    step: '04',
    title: 'Deploy & Handoff',
    desc: 'Containerized CI/CD delivery with clear architecture docs and long-term maintainability.'
  }
];

export default function ServicesSection({ activeTab, setActiveTab }) {
  const { trackInterest } = usePersonalization();
  const [selectedId, setSelectedId] = useState(CAPABILITIES[0].id);

  const activeCap = CAPABILITIES.find((c) => c.id === selectedId) || CAPABILITIES[0];

  const handleSelectCapability = (cap) => {
    setSelectedId(cap.id);
    trackInterest(cap.category, 2, `Explored ${cap.title}`);
  };

  return (
    <div className={`tab-pane fade pl--30 pl_md--10 pl_sm--10 ${activeTab === 'service' ? 'show active' : ''}`} id="service" role="tabpanel">
      <div className="personal-portfolio-right-inner-wrapper mt--50 about-tab in-bentogrid">

        {/* Banner Card Header */}
        <div
          className="banner-personal-portfolio tmponhover paralax-image tmp-card-body with-bento-about-banner tmp-profile-card position-relative mb--30 p-4 p-md-5"
          style={{
            borderRadius: '16px',
            background: '#10151f',
            border: '1px solid var(--persona-accent-border, rgba(56, 189, 248, 0.25))'
          }}
        >
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <h4 className="subtitle theme-gradient m-0" style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '1px' }}>
              <i className="fa-solid fa-layer-group me-2"></i> SERVICES &amp; SPECIALIZATIONS
            </h4>
            <span style={{ fontSize: '11px', color: '#00e676', backgroundColor: 'rgba(0, 230, 118, 0.12)', padding: '3px 12px', borderRadius: '20px', border: '1px solid rgba(0, 230, 118, 0.3)', fontWeight: '600' }}>
              🟢 Available for Engineering Projects
            </span>
          </div>

          <h1 style={{ fontSize: '28px', color: '#ffffff', fontWeight: '800', lineHeight: '1.3' }}>
            Engineering Scalable <span style={{ color: 'var(--persona-accent, #38bdf8)' }}>Full-Stack Web Apps</span> <br />
            &amp; AI Integrations.
          </h1>

          <p className="mt-3" style={{ fontSize: '15px', lineHeight: '1.7', color: '#a0a8b6' }}>
            Delivering end-to-end software solutions—from responsive frontend interfaces and AI pipelines to high-throughput REST APIs and Government-level UI/UX audits.
          </p>

          {/* 3-Column Mini-Metric Strip */}
          <div className="services-hero-metrics">
            <div className="services-metric-card">
              <span className="services-metric-value">4 Core Pillars</span>
              <span className="services-metric-label">AI, Backend, Full-Stack, UX Audits</span>
            </div>
            <div className="services-metric-card">
              <span className="services-metric-value">15% – 40%</span>
              <span className="services-metric-label">Speed &amp; Vitals Gains</span>
            </div>
            <div className="services-metric-card">
              <span className="services-metric-value">2</span>
              <span className="services-metric-label">Govt Department Audits</span>
            </div>
          </div>

          <div className="tmp-light light-left"></div>
        </div>

        {/* Interactive Capability Explorer */}
        <div className="mb--50 banner-personal-portfolio signle-section">
          <div className="section-header pb--20">
            <h4 className="subtitle" style={{ color: 'var(--persona-accent, #38bdf8)', fontSize: '13px', fontWeight: '700' }}>
              <i className="fa-regular fa-gears me-2"></i> CAPABILITY EXPLORER
            </h4>
            <h2 className="title" style={{ fontSize: '24px', fontWeight: '800', color: '#ffffff' }}>
              Technical Services &amp; <span style={{ color: 'var(--persona-accent, #38bdf8)' }}>Capabilities</span>
            </h2>
          </div>

          <div className="capability-explorer">
            <div className="capability-selector" role="tablist" aria-label="Engineering Capabilities">
              {CAPABILITIES.map((cap) => {
                const isActive = cap.id === activeCap.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`capability-tab-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleSelectCapability(cap)}
                  >
                    <span className="capability-tab-title">{cap.title}</span>
                    <span className="capability-tab-sub">{cap.sub}</span>
                  </button>
                );
              })}
            </div>

            <div className="capability-detail-panel" role="tabpanel" aria-label={activeCap.title}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <div className="capability-detail-header">
                    <h3 className="capability-detail-title">{activeCap.title}</h3>
                    <span className="capability-detail-badge">{activeCap.badge}</span>
                  </div>
                  <p className="capability-detail-desc">{activeCap.desc}</p>
                </div>

                <div className="capability-proof-callout">{activeCap.proof}</div>

                <ul className="capability-deliverables">
                  {activeCap.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="capability-tech-pills">
                  {activeCap.tags.map((tag) => (
                    <span key={tag} className="capability-tech-pill">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="capability-actions">
                <button
                  type="button"
                  className="capability-btn-primary"
                  onClick={() => setActiveTab?.('contactme')}
                >
                  Discuss this scope →
                </button>
                <button
                  type="button"
                  className="capability-btn-secondary"
                  onClick={() => setActiveTab?.('projects')}
                >
                  View Related Projects
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2x2 Methodology / Process Grid */}
        <div className="mb--30 banner-personal-portfolio signle-section">
          <div className="section-header pb--20">
            <h4 className="subtitle" style={{ color: 'var(--persona-accent, #38bdf8)', fontSize: '13px', fontWeight: '700' }}>
              <i className="fa-regular fa-diagram-project me-2"></i> METHODOLOGY
            </h4>
            <h2 className="title" style={{ fontSize: '24px', fontWeight: '800', color: '#ffffff' }}>
              How I <span style={{ color: 'var(--persona-accent, #38bdf8)' }}>Deliver</span>
            </h2>
          </div>

          <div className="methodology-grid">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.step} className="methodology-step-card">
                <span className="methodology-step-num">{step.step}</span>
                <h4 className="methodology-step-title">{step.title}</h4>
                <p className="methodology-step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
