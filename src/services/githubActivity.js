const GITHUB_USERNAME = 'mokarramshahban';
const CACHE_KEY = 'gh_activity_pulse_v4';
const LEGACY_CACHE_KEYS = [
  'gh_activity_pulse_v3',
  'gh_activity_pulse_v2',
  'gh_activity_pulse_v1'
];
const TTL_MS = 20 * 60 * 1000; // 20 minutes

const CURATED_LANGUAGES = [
  { name: 'JavaScript', percent: 50, color: '#f1e05a' },
  { name: 'Python', percent: 40, color: '#22c55e' },
  { name: 'Rust', percent: 10, color: '#f97316' }
];

const REPO_LANGUAGE_OVERRIDES = {
  'mokarramshahban-portfolio': 'React',
  Schedaro: 'Python · TS · Rust'
};

function getRepoLanguage(name, fallbackLang) {
  return REPO_LANGUAGE_OVERRIDES[name] || fallbackLang || 'Code';
}

const FALLBACK_ACTIVE_REPOS = [
  {
    name: 'mokarramshahban-portfolio',
    url: 'https://github.com/mokarramshahban/mokarramshahban-portfolio',
    language: 'React',
    pushedAt: null
  },
  {
    name: 'Schedaro',
    url: 'https://github.com/mokarramshahban/Schedaro',
    language: 'Python · TS · Rust',
    pushedAt: null
  },
  {
    name: 'Elvate',
    url: 'https://github.com/mokarramshahban/Elvate',
    language: 'JavaScript',
    pushedAt: null
  },
  {
    name: 'appifyra',
    url: 'https://github.com/mokarramshahban/appifyra',
    language: 'JavaScript',
    pushedAt: null
  }
];

const LANGUAGE_COLORS = {
  JavaScript: '#facc15',
  TypeScript: '#38bdf8',
  Python: '#34d399',
  HTML: '#fb923c',
  CSS: '#a78bfa',
  Java: '#f87171',
  Shell: '#94a3b8'
};

export function formatRelativeTime(isoDate) {
  if (!isoDate) return '';
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const mins = Math.max(0, Math.floor(diffMs / 60000));
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

function readCache() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function readAnyLegacyCache() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    for (const key of LEGACY_CACHE_KEYS) {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (Array.isArray(parsed.commits) || Array.isArray(parsed.activeRepos))) {
          return { ...parsed, languages: CURATED_LANGUAGES };
        }
      }
    }
    return null;
  } catch {
    return null;
  }
}
function writeCache(payload) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export async function fetchGitHubActivity(forceRefresh = false) {
  const cached = readCache();
  if (!forceRefresh && cached && typeof cached.fetchedAt === 'number') {
    if (Date.now() - cached.fetchedAt < TTL_MS) {
      return { ...cached, fromCache: true, isStaleFallback: false };
    }
  }

  try {
    const reposRes = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=30`
    );

    if (!reposRes.ok) {
      throw new Error(`GitHub API returned ${reposRes.status}`);
    }

    const repos = await reposRes.json();

    // Extract top 4 non-fork active repos & language breakdown
    const nonForkRepos = Array.isArray(repos) ? repos.filter((r) => !r.fork) : [];
    const activeRepos = nonForkRepos.slice(0, 4).map((r) => ({
      name: r.name,
      url: r.html_url,
      language: getRepoLanguage(r.name, r.language),
      pushedAt: r.pushed_at
    }));

    // Fetch latest commits directly from top 4 recently pushed repos (per_page=6 to allow filtering merges)
    const commitResults = await Promise.allSettled(
      activeRepos.map(async (repo) => {
        const res = await fetch(
          `https://api.github.com/repos/${GITHUB_USERNAME}/${repo.name}/commits?per_page=6`
        );
        if (!res.ok) return [];
        const items = await res.json();
        if (!Array.isArray(items)) return [];
        return items
          .map((item) => ({
            sha: (item.sha || '').slice(0, 7),
            message: String(item.commit?.message || 'Update').split('\n')[0],
            repo: repo.name,
            createdAt: item.commit?.author?.date || item.commit?.committer?.date || repo.pushedAt,
            url: item.html_url
          }))
          .filter(
            (c) =>
              !c.message.startsWith('Merge pull request') &&
              !c.message.startsWith('Merge branch')
          );
      })
    );

    const commits = commitResults
      .flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    const languages = CURATED_LANGUAGES;

    const payload = {
      commits,
      languages,
      activeRepos,
      fetchedAt: Date.now()
    };

    writeCache(payload);
    return { ...payload, fromCache: false, isStaleFallback: false };
  } catch {
    const fallbackCache = cached || readAnyLegacyCache();
    if (fallbackCache) {
      return {
        ...fallbackCache,
        languages: CURATED_LANGUAGES,
        fromCache: true,
        isStaleFallback: true
      };
    }
    return {
      commits: [],
      languages: CURATED_LANGUAGES,
      activeRepos: FALLBACK_ACTIVE_REPOS,
      fetchedAt: Date.now(),
      fromCache: false,
      isStaleFallback: true,
      isRateLimitedFallback: true
    };
  }
}
