import type { Level, Section } from "./levels";

type Scores = Partial<Record<Section, number>>;

const KEY = "ezclass_test_session_v1";

type Session = {
  profile?: { name?: string; email?: string };
  levels: Partial<Record<Level, {
    answers: Partial<Record<Section, boolean[]>>;
    scores: Scores; // percentage per section
  }>>;
};

function read(): Session {
  if (typeof window === "undefined") return { levels: {} };
  try {
    const v = localStorage.getItem(KEY);
    return v ? (JSON.parse(v) as Session) : { levels: {} };
  } catch {
    return { levels: {} };
  }
}

function write(s: Session) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
}

export function recordAnswer(level: Level, section: Section, correct: boolean) {
  const s = read();
  const L = (s.levels[level] = s.levels[level] || { answers: {}, scores: {} });
  const arr = (L.answers[section] = L.answers[section] || []);
  arr.push(!!correct);
  write(s);
}

export function finalizeSection(level: Level, section: Section) {
  const s = read();
  const L = (s.levels[level] = s.levels[level] || { answers: {}, scores: {} });
  const arr = L.answers[section] || [];
  const correct = arr.filter(Boolean).length;
  const pct = arr.length ? Math.round((correct / arr.length) * 100) : 0;
  L.scores[section] = pct;
  write(s);
  return pct;
}

export function getSectionScores(level: Level): Scores {
  const s = read();
  return s.levels[level]?.scores || {};
}

export function getOverall(level: Level): number {
  const scores = getSectionScores(level);
  const vals = Object.values(scores).filter((n): n is number => typeof n === "number");
  if (!vals.length) return 0;
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  return Math.round(avg);
}

