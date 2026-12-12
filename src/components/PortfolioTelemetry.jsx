import React, { useState, useEffect, useCallback } from 'react';
import { usePersonalization } from '../context/PersonalizationContext';
import '../styles/PortfolioTelemetry.css';

const THEME_CYCLE = ['fullstack', 'frontend', 'backend', 'ai'];

function getPageLoadMetric() {
  try {
    const nav = performance.getEntriesByType?.('navigation')?.[0];
    const ms = nav?.loadEventEnd > 0
      ? nav.loadEventEnd
      : nav?.domContentLoadedEventEnd > 0
      ? nav.domContentLoadedEventEnd
      : 0;

    if (ms > 0) {
      return ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms`;
    }

    const fcp = performance.getEntriesByType?.('paint')?.find((p) => p.name === 'first-contentful-paint');
    if (fcp?.startTime > 0) {
      return `${Math.round(fcp.startTime)} ms`;
    }
  } catch {
    // Ignore performance API errors
  }
  return 'Ready';
}

function getLocalCacheStats() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { count: 0, kb: '0.0' };
    }
    let count = 0;
    let totalBytes = 0;
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (
        key &&
        (key.startsWith('gh_activity_pulse_') ||
          key.startsWith('ai_cache_') ||
          key === 'puter_ai_consent' ||
          key.startsWith('portfolio_'))
      ) {
        count += 1;
        const val = window.localStorage.getItem(key) || '';
        totalBytes += (key.length + val.length) * 2;
      }
    }
    return {
      count,
      kb: (totalBytes / 1024).toFixed(1)
    };
  } catch {
    return { count: 0, kb: '0.0' };
  }
}

export default function PortfolioTelemetry() {
  const { activePersona, themeConfig, overridePersona, trackInterest } = usePersonalization();
  const [loadTime, setLoadTime] = useState(() => getPageLoadMetric());
  const [fps, setFps] = useState(60);
  const [cacheStats, setCacheStats] = useState(() => getLocalCacheStats());

  const refreshCache = useCallback(() => {
    setCacheStats(getLocalCacheStats());
    trackInterest('ui', 1, 'Inspected Live Telemetry');
  }, [trackInterest]);

  // Re-check navigation timing once load completes
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadTime(getPageLoadMetric());
      setCacheStats(getLocalCacheStats());
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Lightweight FPS sampler (updates every 600ms, pauses when tab is hidden)
  useEffect(() => {
    let frameCount = 0;
    let lastSample = performance.now();
    let rafId = null;

    const tick = (now) => {
      frameCount += 1;
      const elapsed = now - lastSample;
      if (elapsed >= 600) {
        setFps(Math.min(144, Math.round((frameCount * 1000) / elapsed)));
        frameCount = 0;
        lastSample = now;
      }
      if (!document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        frameCount = 0;
        lastSample = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    if (!document.hidden) {
      rafId = requestAnimationFrame(tick);
    }
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const handleCycleTheme = () => {
    const idx = THEME_CYCLE.indexOf(activePersona);
    const next = THEME_CYCLE[(idx + 1) % THEME_CYCLE.length];
    overridePersona(next);
  };

  const fpsColor = fps >= 55 ? '#10b981' : fps >= 35 ? '#f59e0b' : '#ef4444';

  return (
    <section className="telemetry-card" aria-label="Live Portfolio Telemetry">
      <div className="telemetry-header">
        <div className="telemetry-eyebrow-group">
          <span className="telemetry-dot" aria-hidden="true" />
          <span className="telemetry-eyebrow">LIVE TELEMETRY</span>
        </div>
        <span className="telemetry-badge">Client-Side</span>
      </div>

      <div className="telemetry-grid">
        <div className="telemetry-tile">
          <span className="telemetry-label">Page Load</span>
          <span className="telemetry-value" style={{ color: '#10b981' }}>{loadTime}</span>
        </div>

        <div className="telemetry-tile">
          <span className="telemetry-label">Live FPS</span>
          <span className="telemetry-value" style={{ color: fpsColor }}>{fps} FPS</span>
        </div>

        <button
          type="button"
          className="telemetry-tile telemetry-tile--interactive"
          onClick={handleCycleTheme}
          title="Click to cycle Adaptive Theme"
          aria-label={`Active Theme: ${themeConfig?.badge || 'Full-Stack Mode'}. Click to switch.`}
        >
          <span className="telemetry-label">Active Theme ↻</span>
          <span className="telemetry-value" style={{ color: 'var(--persona-accent, #38bdf8)' }}>
            {themeConfig?.badge || 'Full-Stack Mode'}
          </span>
        </button>

        <div className="telemetry-tile">
          <div className="telemetry-label-row">
            <span className="telemetry-label">Local Cache</span>
            <button
              type="button"
              className="telemetry-refresh-btn"
              onClick={refreshCache}
              title="Refresh cache stats"
              aria-label="Refresh local cache stats"
            >
              ↻
            </button>
          </div>
          <span className="telemetry-value">
            {cacheStats.count > 0 ? `${cacheStats.count} keys · ${cacheStats.kb} KB` : 'Cache Ready'}
          </span>
        </div>
      </div>
    </section>
  );
}
