import React, { useState, useEffect, useCallback } from 'react';
import { fetchGitHubActivity, formatRelativeTime } from '../services/githubActivity';
import { usePersonalization } from '../context/PersonalizationContext';
import '../styles/GitHubActivityPulse.css';

const REFRESH_COOLDOWN_MS = 15000;

export default function GitHubActivityPulse() {
  const { trackInterest } = usePersonalization();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastRefreshAt, setLastRefreshAt] = useState(0);

  const loadActivity = useCallback(async (force = false) => {
    setIsLoading(true);
    try {
      const result = await fetchGitHubActivity(force);
      setData(result);
    } catch {
      // Keep existing data if any
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadActivity(false);
  }, [loadActivity]);

  const handleManualRefresh = () => {
    const now = Date.now();
    if (now - lastRefreshAt < REFRESH_COOLDOWN_MS || isLoading) return;
    setLastRefreshAt(now);
    loadActivity(true);
  };

  if (isLoading && !data) {
    return (
      <div className="gh-pulse-card" aria-busy="true" aria-label="Loading GitHub Activity">
        <div className="skeleton" style={{ height: '22px', width: '210px', borderRadius: '6px', marginBottom: '16px' }} />
        <div className="gh-pulse-grid">
          <div className="skeleton" style={{ height: '130px', borderRadius: '14px' }} />
          <div className="skeleton" style={{ height: '130px', borderRadius: '14px' }} />
        </div>
      </div>
    );
  }

  if (!data) return null;

  const statusText = data.isStaleFallback
    ? 'Showing cached data'
    : `Updated ${formatRelativeTime(data.fetchedAt)}`;

  return (
    <section className="gh-pulse-card" aria-label="Live GitHub Activity Pulse">
      <div className="gh-pulse-header">
        <div className="gh-pulse-title-group">
          <span className="gh-pulse-dot" aria-hidden="true" />
          <h3 className="gh-pulse-title">GitHub Activity Pulse</h3>
        </div>

        <div className="gh-pulse-actions">
          <span className="gh-pulse-status">{statusText}</span>
          <button
            type="button"
            className="gh-pulse-refresh-btn"
            onClick={handleManualRefresh}
            disabled={isLoading}
            title="Refresh GitHub activity"
            aria-label="Refresh GitHub activity"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
          </button>
          <a
            href="https://github.com/mokarramshahban"
            target="_blank"
            rel="noopener noreferrer"
            className="gh-pulse-profile-link"
          >
            GitHub ↗
          </a>
        </div>
      </div>

      <div className="gh-pulse-grid">
        {/* 1. Recent Commits */}
        <div className="gh-pulse-block">
          <h4 className="gh-pulse-block-title">Recent Commits</h4>
          <div className="gh-commit-list">
            {data.commits?.length ? (
              data.commits.map((c, idx) => (
                <div key={`${c.sha}-${idx}`} className="gh-commit-row">
                  <span className="gh-repo-pill" title={c.repo}>{c.repo}</span>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gh-commit-msg"
                    title={c.message}
                    onClick={() => trackInterest('systems', 1, 'Inspected GitHub Commit')}
                  >
                    {c.message}
                  </a>
                  <span className="gh-time">{formatRelativeTime(c.createdAt)}</span>
                </div>
              ))
            ) : (
              <span className="gh-time">
                {data.isRateLimitedFallback
                  ? 'Live commits paused (GitHub API limit)'
                  : 'No recent public commits'}
              </span>
            )}
          </div>
        </div>

        {/* 2. Active Repos */}
        <div className="gh-pulse-block">
          <h4 className="gh-pulse-block-title">Active Repositories</h4>
          <div className="gh-repo-list">
            {(data.activeRepos || []).map((repo) => (
              <div key={repo.name} className="gh-active-repo">
                <a href={repo.url} target="_blank" rel="noopener noreferrer" title={repo.name}>
                  {repo.name}
                </a>
                <span className="gh-repo-meta">
                  <span>{repo.language}</span>
                  <span>·</span>
                  <span>{formatRelativeTime(repo.pushedAt)}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="gh-pulse-disclaimer">
        <span aria-hidden="true">🔒</span>
        <span>Reflects personal &amp; open-source public repositories only — private and work repositories are excluded.</span>
      </p>
    </section>
  );
}
