import React, { useState, useEffect, useRef, useCallback } from 'react';
import { usePersonalization } from '../context/PersonalizationContext';
import { knowledgeBase } from '../data/knowledgeBase';
import projectsData from '../data/projects';
import '../styles/MiniTerminal.css';

const COMMAND_NAMES = ['help', 'whoami', 'ls', 'cat', 'theme', 'goto', 'contact', 'neofetch', 'clear', 'exit'];

const QUICK_CHIPS = [
  'help',
  'whoami',
  'ls projects',
  'cat stack.json',
  'neofetch',
  'theme ai',
  'contact'
];

const THEME_MAP = {
  ui: 'frontend',
  systems: 'backend',
  fullstack: 'fullstack',
  ai: 'ai'
};

const TAB_MAP = {
  home: 'home',
  about: 'profile',
  projects: 'projects',
  services: 'service',
  contact: 'contactme'
};

export default function MiniTerminal({ isOpen, onClose, onToggle, setActiveTab }) {
  const { themeConfig, overridePersona, resetPersona, trackInterest } = usePersonalization();
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [entries, setEntries] = useState([
    {
      type: 'output',
      content: (
        <div style={{ color: '#94a3b8' }}>
          Welcome to <span style={{ color: 'var(--persona-accent, #38bdf8)', fontWeight: 700 }}>mokarram@portfolio</span>. Type <span style={{ color: '#ffffff' }}>help</span> or click a chip above to get started.
        </div>
      )
    }
  ]);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  // Global ~ / ` shortcut
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === '`' || e.key === '~') {
        const active = document.activeElement;
        const tag = active?.tagName?.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || active?.isContentEditable) {
          return;
        }
        e.preventDefault();
        onToggle();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, onClose, onToggle]);

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen) {
      trackInterest('systems', 2, 'Opened Developer CLI');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen, trackInterest]);

  // Auto-scroll to latest output
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [entries, isOpen]);

  const runCommand = useCallback(async (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    trackInterest('systems', 1, `CLI: ${trimmed.split(/\s+/)[0]}`);

    setCmdHistory((prev) => [trimmed, ...prev].slice(0, 30));
    setHistoryIndex(-1);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = (args[0] || '').toLowerCase();

    const promptEntry = { type: 'command', text: trimmed };

    if (cmd === 'clear') {
      setEntries([]);
      return;
    }

    if (cmd === 'exit') {
      onClose();
      return;
    }

    let outputNode = null;

    if (cmd === 'help') {
      outputNode = (
        <div style={{ display: 'grid', gap: '4px' }}>
          <div><span style={{ color: '#38bdf8' }}>whoami</span> — Developer bio, degree &amp; focus areas</div>
          <div><span style={{ color: '#38bdf8' }}>ls projects</span> — List featured projects &amp; repo status</div>
          <div><span style={{ color: '#38bdf8' }}>cat stack.json</span> — View categorized tech stack</div>
          <div><span style={{ color: '#38bdf8' }}>theme &lt;ui|systems|fullstack|ai|reset&gt;</span> — Switch Adaptive Theme</div>
          <div><span style={{ color: '#38bdf8' }}>goto &lt;home|about|projects|services|contact&gt;</span> — Navigate to section</div>
          <div><span style={{ color: '#38bdf8' }}>contact [--copy]</span> — Show links (or copy email)</div>
          <div><span style={{ color: '#38bdf8' }}>neofetch</span> — Portfolio &amp; runtime summary</div>
          <div><span style={{ color: '#38bdf8' }}>clear</span> / <span style={{ color: '#38bdf8' }}>exit</span> — Clear output or close terminal</div>
        </div>
      );
    } else if (cmd === 'whoami') {
      const p = knowledgeBase.personalInfo;
      outputNode = (
        <div>
          <div style={{ color: '#ffffff', fontWeight: 700 }}>{p.name} — {p.title}</div>
          <div style={{ color: '#94a3b8' }}>B.Tech CSE · {p.location}</div>
          <div style={{ marginTop: '4px', color: '#cbd5e1' }}>{p.summary}</div>
        </div>
      );
    } else if (cmd === 'ls') {
      if (!arg || arg === 'projects') {
        outputNode = (
          <div style={{ display: 'grid', gap: '6px' }}>
            {projectsData.map((proj) => (
              <div key={proj.id}>
                <span style={{ color: '#38bdf8', fontWeight: 700 }}>{proj.title}</span>{' '}
                <span style={{ color: '#94a3b8' }}>[{(proj.tags || []).slice(0, 4).join(', ')}]</span>{' '}
                {proj.isPrivate ? (
                  <span style={{ color: '#fbbf24' }}>🔒 Private Repo</span>
                ) : (
                  <span style={{ color: '#10b981' }}>Public</span>
                )}
              </div>
            ))}
          </div>
        );
      } else {
        outputNode = <div style={{ color: '#f87171' }}>ls: cannot access &apos;{arg}&apos;: No such directory</div>;
      }
    } else if (cmd === 'cat') {
      if (arg === 'stack.json') {
        const s = knowledgeBase.skills;
        const stackObj = {
          languages: s.languages || [],
          frontend: s.frontend || [],
          backend: s.backendAndAPIs || [],
          databases: s.databases || [],
          generativeAI: s.generativeAI || []
        };
        outputNode = (
          <pre style={{ margin: 0, color: '#7dd3fc', whiteSpace: 'pre-wrap', fontSize: '12px' }}>
            {JSON.stringify(stackObj, null, 2)}
          </pre>
        );
      } else {
        outputNode = <div style={{ color: '#f87171' }}>cat: {arg || '<file>'}: No such file</div>;
      }
    } else if (cmd === 'theme') {
      if (arg === 'reset') {
        resetPersona();
        outputNode = <div style={{ color: '#10b981' }}>✓ Adaptive Theme reset to default (Full-Stack Mode).</div>;
      } else if (THEME_MAP[arg]) {
        overridePersona(THEME_MAP[arg]);
        outputNode = <div style={{ color: '#10b981' }}>✓ Switched Adaptive Theme to <strong>{arg}</strong> mode.</div>;
      } else {
        outputNode = <div style={{ color: '#fbbf24' }}>Usage: theme &lt;ui|systems|fullstack|ai|reset&gt;</div>;
      }
    } else if (cmd === 'goto') {
      if (TAB_MAP[arg]) {
        setActiveTab(TAB_MAP[arg]);
        onClose();
        return;
      }
      outputNode = <div style={{ color: '#fbbf24' }}>Usage: goto &lt;home|about|projects|services|contact&gt;</div>;
    } else if (cmd === 'contact') {
      const p = knowledgeBase.personalInfo;
      if (arg === '--copy' && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(p.email);
        } catch {
          // Ignore clipboard errors
        }
      }
      outputNode = (
        <div style={{ display: 'grid', gap: '4px' }}>
          <div>
            Email: <a href={`mailto:${p.email}`} style={{ color: '#38bdf8' }}>{p.email}</a>
            {arg === '--copy' && <span style={{ color: '#10b981', marginLeft: '8px' }}>(copied!)</span>}
          </div>
          <div>
            GitHub: <a href={p.github} target="_blank" rel="noreferrer" style={{ color: '#38bdf8' }}>{p.github}</a>
          </div>
          <div>
            LinkedIn: <a href={p.linkedin} target="_blank" rel="noreferrer" style={{ color: '#38bdf8' }}>{p.linkedin}</a>
          </div>
        </div>
      );
    } else if (cmd === 'neofetch') {
      const viewport = typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : 'unknown';
      outputNode = (
        <div style={{ display: 'grid', gap: '3px' }}>
          <div><span style={{ color: '#38bdf8', fontWeight: 700 }}>Portfolio</span>: Vite + React 18</div>
          <div><span style={{ color: '#38bdf8', fontWeight: 700 }}>AI Engine</span>: Puter.js (Client-Side)</div>
          <div><span style={{ color: '#38bdf8', fontWeight: 700 }}>Active Theme</span>: {themeConfig?.badge || 'Full-Stack Mode'}</div>
          <div><span style={{ color: '#38bdf8', fontWeight: 700 }}>Viewport</span>: {viewport}</div>
        </div>
      );
    } else {
      outputNode = (
        <div style={{ color: '#f87171' }}>
          command not found: {cmd}. Type &apos;help&apos; to see available commands.
        </div>
      );
    }

    setEntries((prev) => [...prev, promptEntry, { type: 'output', content: outputNode }]);
  }, [onClose, overridePersona, resetPersona, setActiveTab, themeConfig]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const current = input;
      setInput('');
      runCommand(current);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = COMMAND_NAMES.find((c) => c.startsWith(val));
      if (match) {
        setInput(match);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="mini-terminal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Developer Terminal"
      onClick={onClose}
    >
      <div className="mini-terminal-window" onClick={(e) => e.stopPropagation()}>
        {/* macOS-style Window Header */}
        <div className="mini-terminal-header">
          <div className="mini-terminal-dots">
            <button
              type="button"
              className="mini-terminal-dot mini-terminal-dot--close"
              onClick={onClose}
              aria-label="Close terminal"
              title="Close (Esc)"
            />
            <span className="mini-terminal-dot mini-terminal-dot--min" />
            <span className="mini-terminal-dot mini-terminal-dot--max" />
          </div>
          <div className="mini-terminal-title">mokarram@portfolio — zsh</div>
          <div style={{ width: '44px' }} />
        </div>

        {/* Quick-Run Chips */}
        <div className="mini-terminal-chips">
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              className="mini-terminal-chip"
              onClick={() => runCommand(chip)}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Scrollable Output */}
        <div className="mini-terminal-body" ref={bodyRef} onClick={() => inputRef.current?.focus()}>
          {entries.map((entry, idx) => (
            <div key={idx} className="mini-terminal-entry">
              {entry.type === 'command' ? (
                <div>
                  <span className="mini-terminal-prompt">visitor@mokarram:~$</span>
                  <span style={{ color: '#f8fafc' }}>{entry.text}</span>
                </div>
              ) : (
                entry.content
              )}
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <div className="mini-terminal-input-row">
          <span className="mini-terminal-prompt">visitor@mokarram:~$</span>
          <input
            ref={inputRef}
            type="text"
            className="mini-terminal-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g. help)..."
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
