import projectsData from './projects.json';

/**
 * Consolidated single source of truth knowledge base for Mokarram Shahban.
 * Covers bio, work experience, education, skills, achievements, services, and projects.
 */
export const knowledgeBase = {
  personalInfo: {
    name: 'Mokarram Shahban',
    role: 'AI-Focused Software Engineer',
    company: 'Vizva Consultancy Services',
    location: 'Gurugram, India',
    email: 'mokarramshahban.in@gmail.com',
    phone: '+91 9263325669',
    github: 'https://github.com/mokarramshahban',
    linkedin: 'https://www.linkedin.com/in/mokarram-shahban/',
    bio: 'AI-focused Software Engineer with experience across Python, Java, and Node.js. Builds RAG-based document Q&A and internal tools with Python, FastAPI, and PostgreSQL (pgvector); works on a Java and Python platform that uses Apache Kafka; maintains production Java applications. Earlier built REST APIs with Node.js and React and delivered 5+ client web projects as co-founder of a freelance agency. Open to roles in AI/LLM engineering, forward-deployed and solutions engineering, Python backend, Java/SDE, Node.js backend, and full-stack.'
  },

  workExperience: [
    {
      role: 'Software Developer',
      company: 'Vizva Consultancy Services',
      location: 'Gurugram',
      period: 'Jul 2026 – Present',
      details: 'Built an internal developer dashboard with Java, Python (FastAPI), Kafka and React to manage employee tasks and daily workflows. Developed a RAG-based pipeline that answers questions over company documents (ingestion, embeddings, semantic search with Python and PostgreSQL/pgvector) and added output checks to reduce incorrect or unsupported AI answers. Maintain and fix bugs in legacy Java applications, containerized Python services with Docker, and set up CI/CD pipelines. Best Performer of the Month, September 2026.'
    },
    {
      role: 'Full Stack Developer Intern',
      company: 'AOSC Technologies India Pvt. Ltd.',
      location: 'Amritsar',
      period: 'Jan 2026 – Jun 2026',
      details: 'Built REST APIs with Node.js, Express.js and TypeScript connected to React.js frontends and MongoDB. Refactored legacy server-side query logic, improving application load speed, and wrote unit and integration tests for API endpoints using Jest.'
    },
    {
      role: 'Co-Founder & Freelance Web Developer',
      company: 'MS.NEXT.IN',
      location: 'Amritsar',
      period: 'May 2023 – May 2024',
      details: 'Delivered 5+ paid, project-based websites for commercial and educational clients; handled requirements, UI/UX, development, deployment and handover.'
    },
    {
      role: 'Web Development Trainee',
      company: 'Green Apple Media Solution',
      location: 'Amritsar',
      period: 'Sep 2023 – Mar 2024',
      details: 'Training in front-end and back-end web development, including Java; practice projects.'
    },
    {
      role: 'Website Developer (Freelance)',
      company: 'ARKD Enterprises',
      location: 'India',
      period: 'Aug 2023 – Nov 2023',
      details: 'Web apps and custom CMS solutions with JavaScript, HTML, CSS and WordPress.'
    }
  ],

  education: [
    {
      degree: 'B.Tech, Computer Science & Engineering',
      institution: 'Khalsa College of Engineering & Technology',
      location: 'Amritsar',
      period: '2022 – 2026',
      details: 'Bachelor of Technology in Computer Science & Engineering.'
    }
  ],

  achievements: [
    {
      title: 'Best Performer of the Month',
      organization: 'Vizva Consultancy Services',
      period: 'Sep 2026',
      details: 'Recognized as Best Performer of the Month at Vizva Consultancy Services.'
    },
    {
      title: 'Best Poster Presentation Award',
      organization: 'Khalsa College of Engineering & Technology (KCET)',
      period: 'Mar 2025',
      details: 'Awarded Best Poster Presentation Award at KCET.'
    },
    {
      title: 'UX Audits for Government of India Websites',
      organization: 'Jharkhand Transport Dept (Jan 2025) & Dept of Legal Affairs (Mar 2025)',
      period: 'Jan – Mar 2025',
      details: 'Conducted UX audits for Government of India websites: Jharkhand Transport Dept (Jan 2025) and Dept of Legal Affairs (Mar 2025).'
    }
  ],

  skills: {
    languages: ['Python', 'Java', 'Go', 'Rust', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'HTML5', 'CSS3'],
    generativeAI: ['LLMs', 'RAG', 'LangChain', 'OpenAI API', 'Prompt Engineering', 'Embeddings', 'Semantic Search', 'pgvector'],
    backendAndAPIs: ['FastAPI', 'Node.js', 'Express.js', 'Apache Kafka', 'REST APIs', 'SQLAlchemy', 'Alembic', 'Firebase Authentication', 'RBAC', 'Google OR-Tools'],
    frontend: ['React', 'Redux Toolkit', 'Vite', 'Tailwind CSS', 'Responsive Design'],
    databases: ['PostgreSQL', 'MongoDB'],
    devopsAndCloud: ['Docker', 'Docker Compose', 'CI/CD', 'AWS', 'Vercel', 'Git', 'GitHub', 'Linux'],
    testingAndTools: ['Jest', 'Postman', 'Jira', 'Agile/Scrum', 'AI-assisted development (Cursor, Claude Code, GitHub Copilot)']
  },

  services: [
    'AI & RAG Applications (LLMs, LangChain, OpenAI API, pgvector, Semantic Search)',
    'Backend APIs & Distributed Systems (Python, FastAPI, Java, Apache Kafka, Node.js, Express.js)',
    'Full-Stack Web Development (React, TypeScript, Redux Toolkit, Vite, PostgreSQL, MongoDB)'
  ],

  // Dynamically formatted project summaries from projects.json
  projects: (projectsData || []).map(p => ({
    name: p.name,
    language: p.language,
    summary: p.summary,
    highlight: p.highlight,
    tags: p.tags ? p.tags.join(', ') : '',
    url: p.repoUrl
  }))
};

/**
 * Format the knowledgeBase object into a clean, labeled plain text block for the AI system prompt.
 * Avoids dumping raw JSON and formats readable text for higher quality answers.
 */
export function formatKnowledgeBaseForAI(kb = knowledgeBase) {
  const p = kb.personalInfo;
  
  let formatted = `
DEVELOPER PROFILE:
Name: ${p.name}
Role: ${p.role} at ${p.company}
Location: ${p.location}
Email: ${p.email}
GitHub: ${p.github}
LinkedIn: ${p.linkedin}
Bio: ${p.bio}

WORK EXPERIENCE:
${kb.workExperience.map(w => `- ${w.role} at ${w.company} (${w.period}, ${w.location}): ${w.details}`).join('\n')}

EDUCATION:
${kb.education.map(e => `- ${e.degree} - ${e.institution} (${e.period}): ${e.details}`).join('\n')}

SKILLS & TECHNICAL PROFICIENCIES:
- Frontend: ${kb.skills.frontend.join(', ')}
- Backend: ${kb.skills.backend.join(', ')}
- Databases: ${kb.skills.databases.join(', ')}
- Developer Tools & Testing: ${kb.skills.tooling.join(', ')}

SERVICES & OFFERINGS:
${kb.services.map(s => `- ${s}`).join('\n')}

KEY ACHIEVEMENTS & AWARDS:
${kb.achievements.map(a => `- ${a.title} (${a.organization}, ${a.period}): ${a.details}`).join('\n')}

FEATURED OPEN SOURCE & FULL STACK PROJECTS (${kb.projects.length} Total Repositories):
${kb.projects.slice(0, 10).map(pr => `- ${pr.name} (${pr.language}): ${pr.summary} Highlight: "${pr.highlight}". Tech: [${pr.tags}]. Link: ${pr.url}`).join('\n')}
`;

  return formatted.trim();
}
