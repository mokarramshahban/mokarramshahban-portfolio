/**
 * Interactive system architecture definitions for featured portfolio projects.
 * Keys match project names in src/data/projects.json (case-insensitive lookup via helper).
 */
export const projectArchitectures = {
  'mokarramshahban-portfolio': {
    title: 'AI-Enhanced Portfolio Architecture',
    nodes: [
      {
        id: 'react-ui',
        label: 'React + Vite UI',
        layer: 'Client',
        role: 'Renders the Bento grid, Adaptive Theme Engine, Mini-Terminal, and lazy-loaded sections.',
        dataIn: 'User clicks, theme signals, JD/chat queries',
        dataOut: 'Structured prompts & UI state updates',
        tradeOff: 'Vite code-splitting + React lazy routes keep initial bundle fast without needing Next.js SSR.'
      },
      {
        id: 'ai-cache',
        label: 'TTL Local Cache',
        layer: 'Cache',
        role: 'Hashes normalized queries in localStorage with a 24h TTL and per-namespace cap.',
        dataIn: 'Normalized query key',
        dataOut: 'Cached JSON result or cache miss',
        tradeOff: 'Client-side localStorage cache avoids Redis/backend hosting costs while eliminating repeat AI latency.'
      },
      {
        id: 'puter-ai',
        label: 'Puter.js AI',
        layer: 'AI',
        role: 'Executes client-side LLM inference (gpt-4o-mini) after explicit user consent.',
        dataIn: 'System prompt + portfolio context',
        dataOut: 'Strict JSON or streaming chat reply',
        tradeOff: 'Zero-backend Puter.js auth & inference removes API key exposure and server maintenance.'
      },
      {
        id: 'local-fallback',
        label: 'Local NLP Engine',
        layer: 'Client',
        role: 'Provides deterministic keyword matching and cosine similarity when offline or declined.',
        dataIn: 'Query tokens + local project/skill vectors',
        dataOut: 'Instant ranked matches',
        tradeOff: 'Guarantees 100% feature availability even if third-party AI is unavailable or declined.'
      }
    ],
    edges: [
      { from: 'react-ui', to: 'ai-cache', label: 'Query' },
      { from: 'ai-cache', to: 'puter-ai', label: 'Cache Miss' },
      { from: 'puter-ai', to: 'local-fallback', label: 'Fallback' }
    ]
  },
  devtinder: {
    title: 'DevTinder Social Platform Architecture',
    nodes: [
      {
        id: 'react-client',
        label: 'React.js Client',
        layer: 'Client',
        role: 'Swipeable developer discovery feed, profile editor, and connection request views.',
        dataIn: 'User actions & JWT cookie',
        dataOut: 'REST API requests',
        tradeOff: 'SPA with protected routes gives app-like responsiveness compared to server-rendered templates.'
      },
      {
        id: 'express-api',
        label: 'Node + Express API',
        layer: 'API',
        role: 'Handles auth middleware, connection state machine, and feed pagination.',
        dataIn: 'HTTP + JWT token',
        dataOut: 'Validated JSON responses',
        tradeOff: 'Express middleware pipeline keeps auth and validation modular without heavy framework overhead.'
      },
      {
        id: 'jwt-auth',
        label: 'JWT Auth Guard',
        layer: 'Security',
        role: 'Verifies signed tokens on every protected route and attaches user context.',
        dataIn: 'Authorization cookie / header',
        dataOut: 'Decoded user ID',
        tradeOff: 'Stateless JWTs scale horizontally without server-side session store lookups.'
      },
      {
        id: 'mongodb',
        label: 'MongoDB',
        layer: 'Database',
        role: 'Stores user profiles, tech stack tags, and indexed connection request documents.',
        dataIn: 'Mongoose queries & aggregations',
        dataOut: 'Filtered feed & user docs',
        tradeOff: 'Flexible document schema fits evolving developer profiles and nested skill arrays cleanly.'
      }
    ],
    edges: [
      { from: 'react-client', to: 'express-api', label: 'HTTPS' },
      { from: 'express-api', to: 'jwt-auth', label: 'Verify' },
      { from: 'jwt-auth', to: 'mongodb', label: 'Query' }
    ]
  },
  flixfusion: {
    title: 'FlixFusion Streaming UI Architecture',
    nodes: [
      {
        id: 'react-ui',
        label: 'React + Redux UI',
        layer: 'Client',
        role: 'Renders hero trailers, category carousels, and search/filter views.',
        dataIn: 'User browse & search events',
        dataOut: 'TMDB queries & Redux actions',
        tradeOff: 'Redux Toolkit centralizes movie list caching across views without prop drilling.'
      },
      {
        id: 'firebase-auth',
        label: 'Firebase Auth',
        layer: 'Auth',
        role: 'Manages user sign-up, login, and persistent session state.',
        dataIn: 'Email/password credentials',
        dataOut: 'Authenticated user session',
        tradeOff: 'Managed Firebase Auth eliminates custom auth server boilerplate for a frontend-focused app.'
      },
      {
        id: 'tmdb-api',
        label: 'TMDB REST API',
        layer: 'API',
        role: 'Streams real-time movie metadata, genres, ratings, and trailer keys.',
        dataIn: 'Category & search params',
        dataOut: 'Paginated movie JSON',
        tradeOff: 'Direct client fetch with memoized slices avoids maintaining a proxy backend.'
      }
    ],
    edges: [
      { from: 'react-ui', to: 'firebase-auth', label: 'Session' },
      { from: 'react-ui', to: 'tmdb-api', label: 'Fetch' }
    ]
  },
  roomnest: {
    title: 'Roomnest Accommodation Portal Architecture',
    nodes: [
      {
        id: 'ui-layer',
        label: 'Frontend Views',
        layer: 'Client',
        role: 'Property listings, search filters, and booking/inquiry forms.',
        dataIn: 'Filter & booking inputs',
        dataOut: 'REST requests',
        tradeOff: 'Componentized listing cards keep search filtering snappy on mobile and desktop.'
      },
      {
        id: 'backend-api',
        label: 'Node / Express API',
        layer: 'API',
        role: 'Handles property CRUD, availability checks, and user inquiries.',
        dataIn: 'Validated payloads',
        dataOut: 'Listing & booking JSON',
        tradeOff: 'RESTful endpoints keep client-server contracts predictable and easy to test.'
      },
      {
        id: 'db-store',
        label: 'MongoDB Store',
        layer: 'Database',
        role: 'Persists property listings, amenities, pricing, and user records.',
        dataIn: 'Indexed filter queries',
        dataOut: 'Matching properties',
        tradeOff: 'Document model maps naturally to variable property amenities and photo arrays.'
      }
    ],
    edges: [
      { from: 'ui-layer', to: 'backend-api', label: 'REST' },
      { from: 'backend-api', to: 'db-store', label: 'CRUD' }
    ]
  },
  schedaro: {
    title: 'Schedaro Multi-Institution Scheduling Architecture',
    nodes: [
      {
        id: 'react-ts-calendar',
        label: 'React + TypeScript Calendar',
        layer: 'Client',
        stack: ['React', 'TypeScript'],
        role: 'Interactive weekly timetable grid & multi-institution views.',
        dataIn: 'User schedule edits & filters',
        dataOut: 'Typed REST payloads',
        tradeOff: 'Type-safe client state prevents scheduling overlap bugs before hitting the API.'
      },
      {
        id: 'fastapi-service',
        label: 'FastAPI + Rust Engine',
        layer: 'API',
        stack: ['FastAPI', 'Rust', 'Pydantic'],
        role: 'Async scheduling endpoints, Pydantic validation, and Rust-accelerated conflict/timetable solving.',
        dataIn: 'Validated JSON requests',
        dataOut: 'Conflict-free schedule responses',
        tradeOff: 'Combining FastAPI with Rust for constraint solving delivers high-throughput scheduling without rewriting the entire API.'
      },
      {
        id: 'sqlalchemy-postgres',
        label: 'SQLAlchemy + PostgreSQL',
        layer: 'Database',
        stack: ['SQLAlchemy', 'PostgreSQL'],
        role: 'Relational schema for institutions, rooms, faculty, and time slots.',
        dataIn: 'Transactional SQL queries',
        dataOut: 'Consistent timetable records',
        tradeOff: 'Strict foreign-key constraints and ACID transactions guarantee zero double-bookings.'
      },
      {
        id: 'docker-compose',
        label: 'Docker Compose',
        layer: 'Infra',
        stack: ['Docker'],
        role: 'Multi-container orchestration for frontend, API, and Postgres.',
        dataIn: 'Service configs & env vars',
        dataOut: 'Isolated local/staging stack',
        tradeOff: 'Reproducible one-command local/staging environments without Kubernetes overhead.'
      }
    ],
    edges: [
      { from: 'react-ts-calendar', to: 'fastapi-service', label: 'REST' },
      { from: 'fastapi-service', to: 'sqlalchemy-postgres', label: 'SQL' },
      { from: 'sqlalchemy-postgres', to: 'docker-compose', label: 'Container' }
    ]
  },
  'express-mongo-chat': {
    title: 'Real-Time Express & Mongo Chat Architecture',
    nodes: [
      {
        id: 'chat-client',
        label: 'Chat Client',
        layer: 'Client',
        role: 'Renders live message threads, typing indicators, and room switching.',
        dataIn: 'User messages & socket events',
        dataOut: 'WebSocket frames',
        tradeOff: 'Persistent WebSocket connection avoids polling latency for instant message delivery.'
      },
      {
        id: 'socket-server',
        label: 'Express + Socket.IO',
        layer: 'API',
        role: 'Broadcasts room messages and manages active socket connections.',
        dataIn: 'Incoming socket events',
        dataOut: 'Room broadcasts',
        tradeOff: 'Socket.IO provides automatic reconnection and room abstractions over raw WebSockets.'
      },
      {
        id: 'mongo-history',
        label: 'MongoDB History',
        layer: 'Database',
        role: 'Persists chat history and room metadata for reload recovery.',
        dataIn: 'Message documents',
        dataOut: 'Ordered thread history',
        tradeOff: 'Append-friendly document storage keeps message writes fast.'
      }
    ],
    edges: [
      { from: 'chat-client', to: 'socket-server', label: 'WS' },
      { from: 'socket-server', to: 'mongo-history', label: 'Persist' }
    ]
  },
  'tripazi-travel-agency': {
    title: 'TRIPAZI Travel Agency Architecture',
    nodes: [
      {
        id: 'react-views',
        label: 'React UI Views',
        layer: 'Client',
        role: 'Renders destination showcases, package cards, and responsive navigation.',
        dataIn: 'User scroll & package selection',
        dataOut: 'Interactive UI transitions',
        tradeOff: 'Componentized React sections keep media-heavy travel layouts maintainable.'
      },
      {
        id: 'state-scroll',
        label: 'State & Inquiry Flow',
        layer: 'Client',
        role: 'Manages destination filters, modal previews, and booking inquiry state.',
        dataIn: 'Filter & form inputs',
        dataOut: 'Validated inquiry payload',
        tradeOff: 'Local component state avoids unnecessary global store complexity.'
      },
      {
        id: 'static-delivery',
        label: 'Static Build Delivery',
        layer: 'Hosting',
        role: 'Serves optimized assets and responsive layouts directly from CDN.',
        dataIn: 'HTTP requests',
        dataOut: 'Cached static bundle',
        tradeOff: 'Zero-server static hosting delivers fast initial loads with minimal operational overhead.'
      }
    ],
    edges: [
      { from: 'react-views', to: 'state-scroll', label: 'Interact' },
      { from: 'state-scroll', to: 'static-delivery', label: 'Deliver' }
    ]
  },
  'food-delivery-app-ui-react.js': {
    title: 'Food Delivery React App Architecture',
    nodes: [
      {
        id: 'menu-ui',
        label: 'React Menu & Cart UI',
        layer: 'Client',
        role: 'Displays restaurant listings, menu items, and live cart drawer.',
        dataIn: 'Search, filter & cart clicks',
        dataOut: 'Cart state updates',
        tradeOff: 'Reusable card components keep menu browsing responsive across viewports.'
      },
      {
        id: 'cart-state',
        label: 'Cart & Filter Engine',
        layer: 'State',
        role: 'Computes item quantities, subtotals, and category filtering in real time.',
        dataIn: 'Cart actions',
        dataOut: 'Derived order summary',
        tradeOff: 'Client-side state calculations give instant feedback without round-trip API delays.'
      },
      {
        id: 'static-bundle',
        label: 'Vite / React Bundle',
        layer: 'Hosting',
        role: 'Bundles optimized JS/CSS assets for fast browser rendering.',
        dataIn: 'Browser navigation',
        dataOut: 'Rendered SPA',
        tradeOff: 'Client-side SPA architecture simplifies deployment for a UI-focused showcase.'
      }
    ],
    edges: [
      { from: 'menu-ui', to: 'cart-state', label: 'Dispatch' },
      { from: 'cart-state', to: 'static-bundle', label: 'Render' }
    ]
  },
  'student-management-api': {
    title: 'Student Management API Architecture',
    nodes: [
      {
        id: 'api-client',
        label: 'REST Client',
        layer: 'Client',
        role: 'Sends CRUD requests for student records, grades, and enrollment.',
        dataIn: 'JSON payloads & params',
        dataOut: 'HTTP requests',
        tradeOff: 'Standard REST conventions make endpoints easy to consume from any frontend or tool.'
      },
      {
        id: 'rest-api',
        label: 'Backend REST API',
        layer: 'API',
        role: 'Validates inputs, enforces business rules, and routes CRUD operations.',
        dataIn: 'HTTP requests',
        dataOut: 'Structured JSON responses',
        tradeOff: 'Layered controller/service separation keeps validation and routing clean.'
      },
      {
        id: 'data-layer',
        label: 'Database Layer',
        layer: 'Database',
        role: 'Persists student profiles and academic records reliably.',
        dataIn: 'Indexed queries',
        dataOut: 'Student records',
        tradeOff: 'Structured persistence ensures consistent lookups and updates.'
      }
    ],
    edges: [
      { from: 'api-client', to: 'rest-api', label: 'HTTP' },
      { from: 'rest-api', to: 'data-layer', label: 'Query' }
    ]
  }
};

function normalizeKey(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[\s_.-]+/g, '');
}

const NORMALIZED_ARCHITECTURES = Object.entries(projectArchitectures).reduce((acc, [key, val]) => {
  acc[normalizeKey(key)] = val;
  return acc;
}, {});

function buildFallbackArchitecture(project) {
  const name = project?.name || project?.title || 'Project';
  const language = project?.language || 'JavaScript';
  const tags = Array.isArray(project?.tags) ? project.tags : [];
  const haystack = `${name} ${language} ${tags.join(' ')} ${project?.summary || ''}`.toLowerCase();

  const frontendMatches = [];
  if (/\breact\b/.test(haystack)) frontendMatches.push('React');
  if (/\btypescript\b/.test(haystack)) frontendMatches.push('TypeScript');
  if (/\bvite\b/.test(haystack)) frontendMatches.push('Vite');
  if (/\btailwind\b/.test(haystack)) frontendMatches.push('Tailwind');
  if (/\bhtml\b|\bcss\b/.test(haystack)) frontendMatches.push('HTML/CSS');
  const frontendStack = frontendMatches.length ? frontendMatches : [language];

  const backendMatches = [];
  if (/\bfastapi\b/.test(haystack)) backendMatches.push('FastAPI');
  if (/\bexpress\b/.test(haystack)) backendMatches.push('Express');
  if (/\bnode\b/.test(haystack)) backendMatches.push('Node.js');
  if (/\bpython\b/.test(haystack)) backendMatches.push('Python');
  if (/\bflask\b/.test(haystack)) backendMatches.push('Flask');
  if (/\bdjango\b/.test(haystack)) backendMatches.push('Django');

  const dataMatches = [];
  if (/\bpostgres\b|\bpostgresql\b/.test(haystack)) dataMatches.push('PostgreSQL');
  if (/\bsqlalchemy\b/.test(haystack)) dataMatches.push('SQLAlchemy');
  if (/\bmongo\b|\bmongodb\b/.test(haystack)) dataMatches.push('MongoDB');
  if (/\bredis\b/.test(haystack)) dataMatches.push('Redis');
  if (/\bdocker\b/.test(haystack)) dataMatches.push('Docker');
  if (/\blocalstorage\b/.test(haystack)) dataMatches.push('localStorage');

  const isAI = /\b(ai|llm|ml|puter|nlp|gpt|openai|rag)\b/.test(haystack);

  if (isAI) {
    return {
      title: `${name} Architecture`,
      nodes: [
        {
          id: 'input-layer',
          label: `${frontendStack.slice(0, 2).join(' + ')} UI`,
          layer: 'Client',
          stack: frontendStack.slice(0, 2),
          role: 'Captures user queries and prepares structured context.',
          dataIn: 'User input',
          dataOut: 'Formatted prompt',
          tradeOff: `Built with ${frontendStack.join(' + ')} to keep input validation responsive in the browser.`
        },
        {
          id: 'ai-layer',
          label: 'AI Inference Layer',
          layer: 'AI',
          stack: ['LLM'],
          role: 'Runs inference or semantic matching against project context.',
          dataIn: 'Structured prompt',
          dataOut: 'Model response',
          tradeOff: 'Focused prompt constraints reduce hallucinations and keep responses concise.'
        },
        {
          id: 'output-ui',
          label: 'Structured Output UI',
          layer: 'Client',
          stack: frontendStack.slice(0, 2),
          role: 'Renders parsed results cleanly for the visitor.',
          dataIn: 'AI response',
          dataOut: 'Formatted UI cards',
          tradeOff: 'Structured rendering ensures predictable layout even when AI outputs vary.'
        }
      ],
      edges: [
        { from: 'input-layer', to: 'ai-layer', label: 'Prompt' },
        { from: 'ai-layer', to: 'output-ui', label: 'Result' }
      ]
    };
  }

  if (backendMatches.length > 0) {
    const apiLabel = `${backendMatches.slice(0, 2).join(' + ')} Service`;
    const dbLabel = dataMatches.length ? dataMatches.slice(0, 2).join(' + ') : 'Persistent Store';
    return {
      title: `${name} Architecture`,
      nodes: [
        {
          id: 'client-layer',
          label: `${frontendStack.slice(0, 2).join(' + ')} Client`,
          layer: 'Client',
          stack: frontendStack.slice(0, 2),
          role: 'Sends structured requests and handles user-facing state.',
          dataIn: 'User actions',
          dataOut: 'HTTP / API requests',
          tradeOff: 'Clear client-server boundary keeps UI and backend concerns decoupled.'
        },
        {
          id: 'api-logic',
          label: apiLabel,
          layer: 'API',
          stack: backendMatches.slice(0, 2),
          role: 'Processes requests, validates payloads, and executes core logic.',
          dataIn: 'Validated requests',
          dataOut: 'JSON responses',
          tradeOff: `Uses ${backendMatches.join(' + ')} for straightforward routing and maintainable business logic.`
        },
        {
          id: 'storage-layer',
          label: dbLabel,
          layer: 'Database',
          stack: dataMatches.length ? dataMatches.slice(0, 2) : ['Database'],
          role: 'Stores and retrieves application records.',
          dataIn: 'Read / write queries',
          dataOut: 'Persisted records',
          tradeOff: 'Structured persistence keeps data consistent across sessions.'
        }
      ],
      edges: [
        { from: 'client-layer', to: 'api-logic', label: 'Request' },
        { from: 'api-logic', to: 'storage-layer', label: 'Query' }
      ]
    };
  }

  return {
    title: `${name} Architecture`,
    nodes: [
      {
        id: 'ui-components',
        label: `${frontendStack.slice(0, 2).join(' + ')} UI`,
        layer: 'Client',
        stack: frontendStack.slice(0, 2),
        role: 'Renders interactive views, controls, and responsive layout.',
        dataIn: 'User interactions',
        dataOut: 'UI state updates',
        tradeOff: `Built with ${frontendStack.join(' + ')} for direct component control without heavy overhead.`
      },
      {
        id: 'client-state',
        label: 'Client State & Logic',
        layer: 'State',
        stack: [language],
        role: 'Handles local computations, validation, and view transitions.',
        dataIn: 'User events',
        dataOut: 'Updated view state',
        tradeOff: 'Running logic client-side gives instant feedback with zero backend latency.'
      },
      {
        id: 'static-delivery',
        label: 'Static Build Delivery',
        layer: 'Hosting',
        stack: ['Static'],
        role: 'Delivers static assets cleanly across desktop and mobile viewports.',
        dataIn: 'Browser load',
        dataOut: 'Rendered app',
        tradeOff: 'Static delivery keeps hosting simple, fast, and reliable.'
      }
    ],
    edges: [
      { from: 'ui-components', to: 'client-state', label: 'Events' },
      { from: 'client-state', to: 'static-delivery', label: 'Render' }
    ]
  };
}

/**
 * Look up an architecture definition by project object or name/ID,
 * falling back to a metadata-driven 3-node architecture for any repo.
 */
export function getProjectArchitecture(projectOrName) {
  if (!projectOrName) return null;
  if (typeof projectOrName === 'string') {
    return NORMALIZED_ARCHITECTURES[normalizeKey(projectOrName)] || null;
  }
  const key = normalizeKey(projectOrName.name || projectOrName.id || projectOrName.title);
  return NORMALIZED_ARCHITECTURES[key] || buildFallbackArchitecture(projectOrName);
}
