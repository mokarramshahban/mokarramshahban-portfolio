import React, { useState } from 'react';
import { usePersonalization } from '../context/PersonalizationContext';
import '../styles/ArchitectureDiagram.css';

export default function ArchitectureDiagram({ architecture }) {
  const { trackInterest } = usePersonalization();
  const nodes = architecture?.nodes || [];
  const edges = architecture?.edges || [];
  const [activeId, setActiveId] = useState(() => nodes[0]?.id || null);

  if (!nodes.length) return null;

  const activeIndex = nodes.findIndex((n) => n.id === activeId);
  const activeNode = nodes[activeIndex] || nodes[0];

  const isEdgeConnected = (edge) => edge.from === activeNode.id || edge.to === activeNode.id;

  const handleKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = nodes[(idx + 1) % nodes.length];
      setActiveId(next.id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = nodes[(idx - 1 + nodes.length) % nodes.length];
      setActiveId(prev.id);
    }
  };

  return (
    <div className="arch-diagram-wrapper">
      <div className="arch-diagram-helper">
        <span aria-hidden="true">⚡</span>
        <span>Click any node to inspect data flow &amp; engineering trade-offs</span>
      </div>

      {/* Node Pipeline */}
      <div className="arch-pipeline" role="tablist" aria-label="System architecture nodes">
        {nodes.map((node, idx) => {
          const isActive = node.id === activeNode.id;
          const isConnected = edges.some(
            (edge) =>
              (edge.from === activeNode.id && edge.to === node.id) ||
              (edge.to === activeNode.id && edge.from === node.id)
          );
          const isDimmed = !isActive && !isConnected;
          const nextNode = nodes[idx + 1];
          const edgeToNext = nextNode
            ? edges.find((e) => e.from === node.id && e.to === nextNode.id) || {
                from: node.id,
                to: nextNode.id,
                label: ''
              }
            : null;

          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`arch-node-btn ${isActive ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                onClick={() => {
                  setActiveId(node.id);
                  const cat = node.layer === 'Client' ? 'ui' : 'systems';
                  trackInterest(cat, 1, `Explored ${node.label} node`);
                }}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                <div className="arch-node-layer">
                  <span className="arch-node-dot" aria-hidden="true" />
                  <span>{node.layer}</span>
                </div>
                <div className="arch-node-label">{node.label}</div>
                {Array.isArray(node.stack) && node.stack[0] && (
                  <span className="arch-node-stack-pill">{node.stack[0]}</span>
                )}
              </button>

              {edgeToNext && (
                <div
                  className={`arch-edge ${isEdgeConnected(edgeToNext) ? 'is-highlighted' : ''}`}
                  aria-hidden="true"
                >
                  {edgeToNext.label && <span className="arch-edge-label">{edgeToNext.label}</span>}
                  <svg className="arch-edge-svg-desktop" width="38" height="14" viewBox="0 0 38 14" fill="none">
                    <line x1="0" y1="7" x2="31" y2="7" className="arch-edge-line" strokeWidth="2" />
                    <path d="M29 3L35 7L29 11" className="arch-edge-line" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg className="arch-edge-svg-mobile" width="14" height="24" viewBox="0 0 14 24" fill="none">
                    <line x1="7" y1="0" x2="7" y2="18" className="arch-edge-line" strokeWidth="2" />
                    <path d="M3 16L7 22L11 16" className="arch-edge-line" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Inspector Card */}
      <div className="arch-inspector-card" role="tabpanel" aria-label={`${activeNode.label} details`}>
        <div className="arch-inspector-header">
          <h6 className="arch-inspector-title">{activeNode.label}</h6>
          <span className="arch-inspector-badge">{activeNode.layer}</span>
        </div>

        <p className="arch-inspector-role">{activeNode.role}</p>

        {Array.isArray(activeNode.stack) && activeNode.stack.length > 0 && (
          <div className="arch-inspector-flow">
            {activeNode.stack.map((tech) => (
              <span key={tech} className="arch-flow-pill">
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="arch-inspector-flow">
          <div className="arch-flow-pill">
            <strong>In:</strong> {activeNode.dataIn}
          </div>
          <div className="arch-flow-pill">
            <strong>Out:</strong> {activeNode.dataOut}
          </div>
        </div>

        <div className="arch-inspector-tradeoff">
          <strong>Engineering Trade-Off:</strong> {activeNode.tradeOff}
        </div>
      </div>
    </div>
  );
}
