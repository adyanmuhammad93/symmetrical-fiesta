export const LEVELS = ["A0", "A1", "A2", "B1", "B2", "C1"] as const;
export type Level = typeof LEVELS[number];

export function isLevel(x: string | null | undefined): x is Level {
  return !!x && (LEVELS as readonly string[]).includes(x);
}

export function nextLevel(level: Level): Level | null {
  const i = LEVELS.indexOf(level);
  if (i < 0 || i === LEVELS.length - 1) return null;
  return LEVELS[i + 1];
}

export function mapScoreToCEFR(score: number): Level {
  if (score <= 20) return "A0";
  if (score <= 35) return "A1";
  if (score <= 50) return "A2";
  if (score <= 65) return "B1";
  if (score <= 80) return "B2";
  return "C1";
}

export type Section = "grammar" | "reading" | "listening" | "writing" | "speaking";

export function shouldPromote(sectionScores: Partial<Record<Section, number>>, overall: number): boolean {
  const allAbove50 = Object.values(sectionScores).every((v) => v === undefined || v >= 50);
  return overall >= 65 && allAbove50;
}

