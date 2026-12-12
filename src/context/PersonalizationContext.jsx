/**
 * Personalization Context Provider
 *
 * Maintains visitor interaction state (clickHistory, interestScores, activePersona, lastSignal)
 * across the portfolio. Persists to localStorage so scores and theme preferences survive reloads.
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  calculateScores,
  getThemeConfig,
  applyThemeToRoot,
} from '../utils/personaEngine';

const CATEGORY_MAP = {
  ui: 'frontend',
  frontend: 'frontend',
  systems: 'backend',
  backend: 'backend',
  fullstack: 'fullstack',
  ai: 'ai',
};

const CATEGORY_LABELS = {
  frontend: 'UI',
  backend: 'Systems',
  fullstack: 'Full-Stack',
  ai: 'AI',
};

const DEFAULT_SCORES = { frontend: 0, backend: 0, fullstack: 0, ai: 0 };

const PersonalizationContext = createContext({
  clickHistory: [],
  activePersona: 'fullstack',
  themeConfig: null,
  scores: DEFAULT_SCORES,
  isPersonaActive: false,
  isManualOverride: false,
  lastSignal: '',
  signalHistory: [],
  trackInteraction: () => {},
  trackInterest: () => {},
  resetPersona: () => {},
  overridePersona: () => {},
  resumeAutoAdaptive: () => {},
});

const STORAGE_KEY = 'portfolio_persona_history';
const OVERRIDE_KEY = 'portfolio_persona_override';
const TELEMETRY_KEY = 'portfolio_adaptive_telemetry_v1';

function loadFromSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function loadOverride() {
  try {
    return localStorage.getItem(OVERRIDE_KEY) || sessionStorage.getItem(OVERRIDE_KEY) || null;
  } catch {
    return null;
  }
}

function loadTelemetry() {
  try {
    const raw = localStorage.getItem(TELEMETRY_KEY);
    if (!raw) return { scores: DEFAULT_SCORES, lastSignal: '', signalHistory: [] };
    const parsed = JSON.parse(raw);
    return {
      scores: { ...DEFAULT_SCORES, ...(parsed.scores || {}) },
      lastSignal: typeof parsed.lastSignal === 'string' ? parsed.lastSignal : '',
      signalHistory: Array.isArray(parsed.signalHistory)
        ? parsed.signalHistory.filter((item) => item && typeof item === 'object')
        : [],
    };
  } catch {
    return { scores: DEFAULT_SCORES, lastSignal: '', signalHistory: [] };
  }
}

export function PersonalizationProvider({ children }) {
  const [clickHistory, setClickHistory] = useState(() => loadFromSession());
  const [overrideId, setOverrideId] = useState(() => loadOverride());
  const [telemetry, setTelemetry] = useState(() => loadTelemetry());
  const [autoPersona, setAutoPersona] = useState('frontend');
  const cooldownRef = useRef({});

  const scores = useMemo(() => {
    const tagScores = calculateScores(clickHistory);
    return {
      frontend: (tagScores.frontend || 0) + (telemetry.scores.frontend || 0),
      backend: (tagScores.backend || 0) + (telemetry.scores.backend || 0),
      fullstack: (tagScores.fullstack || 0) + (telemetry.scores.fullstack || 0),
      ai: (tagScores.ai || 0) + (telemetry.scores.ai || 0),
    };
  }, [clickHistory, telemetry.scores]);

  const evaluateAutoPersona = useCallback(() => {
    setAutoPersona((current) => {
      const entries = Object.entries(scores);
      entries.sort((a, b) => b[1] - a[1]);
      const [topKey, topVal] = entries[0] || ['frontend', 0];
      if (topVal < 3) return 'frontend';
      if (topKey === current) return current;

      const currentScore = scores[current] || 0;
      if (currentScore >= 3) {
        return topVal >= currentScore + 2 ? topKey : current;
      }
      return topVal > currentScore ? topKey : current;
    });
  }, [scores]);

  useEffect(() => {
    if (!overrideId) {
      evaluateAutoPersona();
    }
  }, [overrideId, evaluateAutoPersona]);

  useEffect(() => {
    if (overrideId) return;
    const interval = setInterval(() => {
      if (!document.hidden) {
        evaluateAutoPersona();
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [overrideId, evaluateAutoPersona]);

  const activePersona = overrideId || autoPersona;
  const themeConfig = getThemeConfig(activePersona);
  const totalPoints = scores.frontend + scores.backend + scores.fullstack + scores.ai;
  const isPersonaActive = totalPoints >= 2 || overrideId !== null;
  const isManualOverride = overrideId !== null;

  // Apply CSS variables to root whenever persona changes
  useEffect(() => {
    applyThemeToRoot(themeConfig.theme);
  }, [activePersona, themeConfig]);

  // Persist session history & localStorage telemetry
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(clickHistory));
    } catch {}
  }, [clickHistory]);

  useEffect(() => {
    try {
      localStorage.setItem(TELEMETRY_KEY, JSON.stringify(telemetry));
    } catch {}
  }, [telemetry]);

  const trackInteraction = useCallback((tag) => {
    if (!tag) return;
    setClickHistory((prev) => [...prev, tag]);
    const tagScores = calculateScores([tag]);
    const best = Object.entries(tagScores).sort((a, b) => b[1] - a[1])[0];
    const mapped = best && best[1] > 0 ? best[0] : 'fullstack';
    const label = CATEGORY_LABELS[mapped] || 'Full-Stack';
    setTelemetry((prev) => ({
      ...prev,
      lastSignal: `Clicked ${tag} (+1 ${label})`,
      signalHistory: [
        {
          reason: `Clicked ${tag}`,
          category: mapped,
          label,
          points: 1,
          timestamp: Date.now(),
        },
        ...(prev.signalHistory || []),
      ].slice(0, 12),
    }));
  }, []);

  const trackInterest = useCallback((category, points = 1, reason = '') => {
    const mapped = CATEGORY_MAP[String(category || '').toLowerCase()];
    if (!mapped || !points) return;

    const dedupeKey = `${mapped}:${reason || 'action'}`;
    const now = Date.now();
    if (cooldownRef.current[dedupeKey] && now - cooldownRef.current[dedupeKey] < 15000) {
      return;
    }
    cooldownRef.current[dedupeKey] = now;

    const label = CATEGORY_LABELS[mapped] || mapped;
    const signalText = reason ? `${reason} (+${points} ${label})` : `+${points} ${label}`;

    setTelemetry((prev) => ({
      scores: {
        ...prev.scores,
        [mapped]: (prev.scores[mapped] || 0) + points,
      },
      lastSignal: signalText,
      signalHistory: [
        {
          reason: reason || `Interacted (${label})`,
          category: mapped,
          label,
          points,
          timestamp: now,
        },
        ...(prev.signalHistory || []),
      ].slice(0, 12),
    }));
  }, []);

  const resetPersona = useCallback(() => {
    setClickHistory([]);
    setOverrideId(null);
    setTelemetry({ scores: DEFAULT_SCORES, lastSignal: '', signalHistory: [] });
    try {
      sessionStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(OVERRIDE_KEY);
      localStorage.removeItem(OVERRIDE_KEY);
      localStorage.removeItem(TELEMETRY_KEY);
    } catch {}
    const defaultTheme = getThemeConfig('frontend').theme;
    applyThemeToRoot(defaultTheme);
  }, []);

  const overridePersona = useCallback((personaId) => {
    setOverrideId(personaId);
    try {
      sessionStorage.setItem(OVERRIDE_KEY, personaId);
      localStorage.setItem(OVERRIDE_KEY, personaId);
    } catch {}
  }, []);

  const resumeAutoAdaptive = useCallback(() => {
    setOverrideId(null);
    try {
      sessionStorage.removeItem(OVERRIDE_KEY);
      localStorage.removeItem(OVERRIDE_KEY);
    } catch {}
  }, []);

  return (
    <PersonalizationContext.Provider
      value={{
        clickHistory,
        activePersona,
        themeConfig,
        scores,
        isPersonaActive,
        isManualOverride,
        lastSignal: telemetry.lastSignal,
        signalHistory: telemetry.signalHistory || [],
        trackInteraction,
        trackInterest,
        resetPersona,
        overridePersona,
        resumeAutoAdaptive,
      }}
    >
      {children}
    </PersonalizationContext.Provider>
  );
}

export function usePersonalization() {
  return useContext(PersonalizationContext);
}
