import puter from '@heyputer/puter.js';
import { candidateProfileSummary } from '../data/skillsData.js';

/**
 * Strips markdown code fences and parses JSON safely.
 * @param {string} rawText
 * @returns {Object}
 */
function parseStrictJson(rawText) {
  const cleaned = String(rawText || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

/**
 * Lightweight local fallback matcher used only if Puter.js AI is unavailable
 * or the user cancels the Puter.js sign-in popup.
 */
export function localFallbackAnalyze(jdText = '', skillsMatrix = []) {
  const normalizedJd = (jdText || '').toLowerCase();
  if (!normalizedJd.trim()) {
    return {
      score: 0,
      summary: 'Paste a Job Description above to generate a compatibility report.',
      matchedSkills: [],
      missingSkills: [],
      transferableStrengths: [],
      interviewTalkingPoints: [],
      isFallback: true
    };
  }

  const matchedSkills = skillsMatrix
    .filter(skill =>
      (skill.aliases || []).some(alias => normalizedJd.includes(alias.toLowerCase()))
    )
    .map(skill => skill.name);

  const score = Math.min(95, Math.max(25, matchedSkills.length * 10));

  return {
    score,
    summary: `Local keyword fallback: matched ${matchedSkills.length} skill(s) from your CV. Sign in to Puter.js for full semantic AI analysis.`,
    matchedSkills,
    missingSkills: [],
    transferableStrengths: [
      'Full-stack engineering across Python (FastAPI), Java, Node.js, and React',
      'Production RAG & LLM pipeline experience with PostgreSQL (pgvector) and Kafka'
    ],
    interviewTalkingPoints: [
      'Walk through the RAG document Q&A pipeline and output checks at Vizva Consultancy Services',
      'Discuss Schedaro architecture (React/TS, FastAPI, Google OR-Tools CP-SAT, Rust PyO3)'
    ],
    isFallback: true
  };
}

/**
 * Analyzes a Job Description against Mokarram Shahban's CV using Puter.js LLM.
 *
 * @param {string} jdText - Raw job description text
 * @param {Array<Object>} skillsMatrix - Fallback skill matrix
 * @returns {Promise<Object>} Structured compatibility report
 */
export async function analyzeJobDescriptionWithAI(jdText = '', skillsMatrix = []) {
  if (!jdText || jdText.trim().length === 0) {
    return localFallbackAnalyze('', skillsMatrix);
  }

  const prompt = `You are a technical recruiter assistant. Compare the candidate's CV against the Job Description (JD) and return ONLY valid JSON (no markdown, no extra text).

CANDIDATE CV:
${JSON.stringify(candidateProfileSummary, null, 2)}

JOB DESCRIPTION:
${jdText}

STRICT RULES:
1. Never mark any skill already present in the candidate's CV (including Docker, AWS, Java, Go/Golang, Rust, Python, FastAPI, Kafka, PostgreSQL, pgvector, MongoDB, React, TypeScript, Node.js, Express.js, Jest, CI/CD) as missing.
2. Return ONLY a JSON object with these exact keys:
{
  "score": <number 0-100>,
  "summary": "<2-3 sentence executive fit summary>",
  "matchedSkills": ["<skill1>", "<skill2>"],
  "missingSkills": ["<only genuine gaps not in CV>"],
  "transferableStrengths": ["<strength1>", "<strength2>"],
  "interviewTalkingPoints": ["<talkingPoint1>", "<talkingPoint2>"]
}`;

  try {
    const aiChat = puter?.ai?.chat || (typeof window !== 'undefined' ? window.puter?.ai?.chat : null);
    if (!aiChat) {
      return localFallbackAnalyze(jdText, skillsMatrix);
    }
    const response = await aiChat(prompt);
    const content =
      typeof response === 'string'
        ? response
        : response?.message?.content || response?.text || '';

    const parsed = parseStrictJson(content);

    return {
      score: typeof parsed.score === 'number' ? Math.max(0, Math.min(100, parsed.score)) : 0,
      summary: parsed.summary || 'Analysis completed.',
      matchedSkills: Array.isArray(parsed.matchedSkills) ? parsed.matchedSkills : [],
      missingSkills: Array.isArray(parsed.missingSkills) ? parsed.missingSkills : [],
      transferableStrengths: Array.isArray(parsed.transferableStrengths) ? parsed.transferableStrengths : [],
      interviewTalkingPoints: Array.isArray(parsed.interviewTalkingPoints) ? parsed.interviewTalkingPoints : [],
      isFallback: false
    };
  } catch (err) {
    console.warn('Puter.js AI analysis unavailable, using local fallback:', err);
    return localFallbackAnalyze(jdText, skillsMatrix);
  }
}
