import puter from '@heyputer/puter.js';
import { candidateProfileSummary } from '../data/skillsData.js';
import { getCachedResult, setCachedResult } from './aiCache.js';

const JD_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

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
export function localFallbackAnalyze(jdText = '', skillsMatrix = [], fallbackReason = '') {
  const normalizedJd = (jdText || '').toLowerCase();
  const wordCount = normalizedJd.trim().split(/\s+/).filter(Boolean).length;

  if (wordCount < 15) {
    return {
      score: 0,
      summary: 'Please paste a full job description (at least 15 words) to analyze.',
      matchedSkills: [],
      missingSkills: [],
      transferableStrengths: [],
      interviewTalkingPoints: [],
      isFallback: true,
      fallbackReason
    };
  }

  const matchedSkills = skillsMatrix
    .filter(skill =>
      (skill.aliases || []).some(alias => normalizedJd.includes(alias.toLowerCase()))
    )
    .map(skill => skill.name);

  const score = matchedSkills.length > 0 ? Math.min(95, Math.max(20, matchedSkills.length * 10)) : 0;

  return {
    score,
    summary: `Local keyword fallback: matched ${matchedSkills.length} skill(s) from your CV.${fallbackReason ? ` (Puter.js error: ${fallbackReason})` : ''}`,
    matchedSkills,
    missingSkills: [],
    transferableStrengths: [],
    interviewTalkingPoints: [],
    isFallback: true,
    fallbackReason
  };
}

/**
 * Analyzes a Job Description against Mokarram Shahban's CV using Puter.js LLM.
 *
 * @param {string} jdText - Raw job description text
 * @param {Array<Object>} skillsMatrix - Fallback skill matrix
 * @returns {Promise<Object>} Structured compatibility report
 */
export async function analyzeJobDescriptionWithAI(jdText = '', skillsMatrix = [], options = {}) {
  const wordCount = (jdText || '').trim().split(/\s+/).filter(Boolean).length;
  if (wordCount < 15) {
    return localFallbackAnalyze(jdText, skillsMatrix, 'Input too short');
  }

  const cached = getCachedResult('jd_match', jdText);
  if (cached) {
    return { ...cached, fromCache: true };
  }

  const prompt = `You are a technical recruiter assistant. Compare the candidate's CV against the Job Description (JD) and return ONLY valid JSON (no markdown, no extra text).

CANDIDATE CV:
${JSON.stringify(candidateProfileSummary, null, 2)}

JOB DESCRIPTION:
${jdText}

STRICT RULES:
1. Never mark any skill already present in the candidate's CV (including Docker, AWS, Java, Go/Golang, Rust, Python, FastAPI, Kafka, PostgreSQL, pgvector, MongoDB, React, TypeScript, Node.js, Express.js, Jest, CI/CD) as missing.
2. If the input is gibberish, random keywords, or does not appear to be a real job description, return score: 0, empty matchedSkills/missingSkills/transferableStrengths/interviewTalkingPoints, and a summary explaining that the input does not appear to be a job description.
3. Return ONLY a JSON object with these exact keys:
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
      const reason = 'puter.ai.chat is not available at runtime';
      console.error('Puter AI error:', reason);
      return localFallbackAnalyze(jdText, skillsMatrix, reason);
    }
    if (options.onBeforePuterCall) {
      const allowed = await options.onBeforePuterCall();
      if (!allowed) {
        return localFallbackAnalyze(jdText, skillsMatrix, 'Cancelled by user');
      }
    }
    const response = await aiChat(prompt, { model: 'gpt-4o-mini' });
    const content =
      typeof response === 'string'
        ? response
        : response?.message?.content || response?.text || '';

    const parsed = parseStrictJson(content);

    const result = {
      score: typeof parsed.score === 'number' ? Math.max(0, Math.min(100, parsed.score)) : 0,
      summary: parsed.summary || 'Analysis completed.',
      matchedSkills: Array.isArray(parsed.matchedSkills) ? parsed.matchedSkills : [],
      missingSkills: Array.isArray(parsed.missingSkills) ? parsed.missingSkills : [],
      transferableStrengths: Array.isArray(parsed.transferableStrengths) ? parsed.transferableStrengths : [],
      interviewTalkingPoints: Array.isArray(parsed.interviewTalkingPoints) ? parsed.interviewTalkingPoints : [],
      isFallback: false,
      fromCache: false
    };

    setCachedResult('jd_match', jdText, result, JD_CACHE_TTL_MS);
    return result;
  } catch (err) {
    console.error('Puter AI error:', err);
    const reason = err?.message || (typeof err === 'string' ? err : JSON.stringify(err)) || 'Unknown Puter.js error';
    return localFallbackAnalyze(jdText, skillsMatrix, reason);
  }
}
