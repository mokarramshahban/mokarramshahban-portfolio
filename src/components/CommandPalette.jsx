import React, { useState, useEffect, useRef, useMemo } from 'react';
import { usePersonalization } from '../context/PersonalizationContext';
import { knowledgeBase } from '../data/knowledgeBase';
import '../styles/CommandPalette.css';

export default function CommandPalette({
  isOpen,
  onClose,
  onToggle,
  setActiveTab,
  onOpenTerminal
}) {
  const { activePersona, overridePersona, resetPersona, trackInterest } = usePersonalization();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);

  const inputRef = useRef(null);
  const itemRefs = useRef([]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onToggle();
        return;
      }
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, onClose, onToggle]);

  useEffect(() => {
    if (isOpen) {
      trackInterest('ui', 2, 'Opened Command Palette');
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen, trackInterest]);

  const actions = useMemo(() => {
    const p = knowledgeBase.personalInfo;
    return [
      // Navigation
      {
        id: 'nav-home',
        category: 'Navigation',
        title: 'Go to Home',
        keywords: 'home overview banner',
        run: () => setActiveTab('home')
      },
      {
        id: 'nav-about',
        category: 'Navigation',
        title: 'Go to About',
        keywords: 'about profile bio experience',
        run: () => setActiveTab('profile')
      },
      {
        id: 'nav-projects',
        category: 'Navigation',
        title: 'Go to Projects',
        keywords: 'projects github repos portfolio',
        run: () => setActiveTab('projects')
      },
      {
        id: 'nav-services',
        category: 'Navigation',
        title: 'Go to Services',
        keywords: 'services skills',
        run: () => setActiveTab('service')
      },
      {
        id: 'nav-contact',
        category: 'Navigation',
        title: 'Go to Contact',
        keywords: 'contact email message',
        run: () => setActiveTab('contactme')
      },

      // Projects & Architecture
      {
        id: 'arch-schedaro',
        category: 'Projects & Architecture',
        title: 'Schedaro — View Architecture',
        subtitle: 'Python · FastAPI · Rust · PostgreSQL',
        keywords: 'schedaro rust fastapi postgres architecture',
        run: () => {
          setActiveTab('projects');
          setTimeout(() => {
            window.dispatchEvent(new CustomEvent('open-project-architecture', { detail: 'Schedaro' }));
          }, 80);
        }
      },
      {
        id: 'arch-devtinder',
        category: 'Projects & Architecture',
        title: 'DevTinder — View Architecture',
        subtitle: 'Node.js · Express · MongoDB · JWT',
        keywords: 'devtinder social node express mongo architecture',
        run: () => {
          setActiveTab('projects');
          setTimeout(() => {
            window.dispatchEvent(new CustomEvent('open-project-architecture', { detail: 'DevTinder' }));
          }, 80);
        }
      },
      {
        id: 'arch-portfolio',
        category: 'Projects & Architecture',
        title: 'Portfolio — View Architecture',
        subtitle: 'React · Vite · Puter.js AI',
        keywords: 'portfolio react puter ai cache architecture',
        run: () => {
          setActiveTab('projects');
          setTimeout(() => {
            window.dispatchEvent(
              new CustomEvent('open-project-architecture', { detail: 'mokarramshahban-portfolio' })
            );
          }, 80);
        }
      },
      {
        id: 'arch-tripazi',
        category: 'Projects & Architecture',
        title: 'TRIPAZI — View Architecture',
        subtitle: 'React · Static Hosting',
        keywords: 'tripazi travel react architecture',
        run: () => {
          setActiveTab('projects');
          setTimeout(() => {
            window.dispatchEvent(
              new CustomEvent('open-project-architecture', { detail: 'TRIPAZI-Travel-Agency' })
            );
          }, 80);
        }
      },

      // Adaptive Themes
      {
        id: 'theme-default',
        category: 'Adaptive Themes',
        title: 'Theme: Default',
        keywords: 'theme reset default',
        isActiveTheme: false,
        run: () => resetPersona()
      },
      {
        id: 'theme-ui',
        category: 'Adaptive Themes',
        title: 'Theme: UI / Design',
        keywords: 'theme ui frontend design',
        isActiveTheme: activePersona === 'frontend',
        run: () => overridePersona('frontend')
      },
      {
        id: 'theme-systems',
        category: 'Adaptive Themes',
        title: 'Theme: Systems',
        keywords: 'theme systems backend',
        isActiveTheme: activePersona === 'backend',
        run: () => overridePersona('backend')
      },
      {
        id: 'theme-fullstack',
        category: 'Adaptive Themes',
        title: 'Theme: Full-Stack',
        keywords: 'theme fullstack',
        isActiveTheme: activePersona === 'fullstack',
        run: () => overridePersona('fullstack')
      },
      {
        id: 'theme-ai',
        category: 'Adaptive Themes',
        title: 'Theme: AI',
        keywords: 'theme ai ml',
        isActiveTheme: activePersona === 'ai',
        run: () => overridePersona('ai')
      },

      // Quick Actions
      {
        id: 'action-copy-email',
        category: 'Quick Actions',
        title: `Copy Email (${p.email})`,
        keywords: 'copy email mail contact',
        run: async () => {
          try {
            await navigator.clipboard?.writeText(p.email);
            setCopiedToast(true);
            setTimeout(() => setCopiedToast(false), 2000);
          } catch {
            // Ignore clipboard errors
          }
        }
      },
      {
        id: 'action-terminal',
        category: 'Quick Actions',
        title: 'Open Developer Terminal (~)',
        keywords: 'terminal cli zsh console',
        run: () => onOpenTerminal?.()
      },
      {
        id: 'action-chatbot',
        category: 'Quick Actions',
        title: 'Open AI Assistant',
        keywords: 'ai assistant chat puter bot',
        run: () => window.dispatchEvent(new CustomEvent('open-ai-chatbot'))
      },
      {
        id: 'action-github',
        category: 'Quick Actions',
        title: 'Open GitHub Profile',
        keywords: 'github profile repos',
        run: () => window.open(p.github, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'action-linkedin',
        category: 'Quick Actions',
        title: 'Open LinkedIn Profile',
        keywords: 'linkedin profile social',
        run: () => window.open(p.linkedin, '_blank', 'noopener,noreferrer')
      }
    ];
  }, [activePersona, onOpenTerminal, overridePersona, resetPersona, setActiveTab]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.keywords && item.keywords.toLowerCase().includes(q)) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    itemRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const executeItem = (item) => {
    if (!item) return;
    onClose();
    item.run();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length === 0) return;
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length === 0) return;
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeItem(filtered[activeIndex]);
    }
  };

  // Group filtered items by category while preserving flat index
  const grouped = useMemo(() => {
    const groups = [];
    const map = new Map();
    filtered.forEach((item, flatIdx) => {
      if (!map.has(item.category)) {
        const g = { category: item.category, items: [] };
        map.set(item.category, g);
        groups.push(g);
      }
      map.get(item.category).items.push({ ...item, flatIdx });
    });
    return groups;
  }, [filtered]);

  return (
    <>
      {copiedToast && (
        <div className="cmd-palette-toast" role="status">
          ✓ Email copied to clipboard
        </div>
      )}

      {isOpen && (
        <div
          className="cmd-palette-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          onClick={onClose}
        >
          <div className="cmd-palette-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-palette-search-row">
              <svg
                className="cmd-palette-search-icon"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                className="cmd-palette-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search commands, projects, themes..."
                aria-label="Search commands"
              />
              <span className="cmd-palette-kbd">Esc</span>
            </div>

            <div className="cmd-palette-list">
              {grouped.length === 0 ? (
                <div className="cmd-palette-empty">No matching commands found.</div>
              ) : (
                grouped.map((group) => (
                  <div key={group.category}>
                    <div className="cmd-palette-group-label">{group.category}</div>
                    {group.items.map((item) => {
                      const isActive = item.flatIdx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          ref={(el) => {
                            itemRefs.current[item.flatIdx] = el;
                          }}
                          type="button"
                          className={`cmd-palette-item ${isActive ? 'is-active' : ''}`}
                          onMouseEnter={() => setActiveIndex(item.flatIdx)}
                          onClick={() => executeItem(item)}
                        >
                          <div className="cmd-palette-item-left">
                            <span className="cmd-palette-item-title">{item.title}</span>
                            {item.subtitle && (
                              <span className="cmd-palette-item-sub">{item.subtitle}</span>
                            )}
                          </div>
                          {item.isActiveTheme && (
                            <span className="cmd-palette-active-badge">Active</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="cmd-palette-footer">
              <span>↑↓ Navigate · ↵ Select · Esc Close</span>
              <span>Ctrl+K / ⌘K</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
