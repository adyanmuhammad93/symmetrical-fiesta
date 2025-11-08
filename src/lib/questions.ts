import type { Level, Section } from "./levels";

export type QuestionData = {
  prompt: string;
  options: string[];
  answerIndex: number; // index in options
};

// Import available banks statically (tree-shakable by Next)
import grammarA0 from "@/data/questions/grammar.A0.json";
import grammarA1 from "@/data/questions/grammar.A1.json";
import grammarA2 from "@/data/questions/grammar.A2.json";
import grammarB1 from "@/data/questions/grammar.B1.json";
import grammarB2 from "@/data/questions/grammar.B2.json";
import grammarC1 from "@/data/questions/grammar.C1.json";

import readingA0 from "@/data/questions/reading.A0.json";
import readingA1 from "@/data/questions/reading.A1.json";
import readingA2 from "@/data/questions/reading.A2.json";
import readingB1 from "@/data/questions/reading.B1.json";
import readingB2 from "@/data/questions/reading.B2.json";
import readingC1 from "@/data/questions/reading.C1.json";

export type ReadingBank = {
  passage: { text: string; image?: string };
  questions: QuestionData[];
};

export type ListeningBank = {
  audio?: string;
  transcript?: string;
  questions: QuestionData[];
};

export type WritingBank = {
  prompt: string;
};

export type SpeakingBank = {
  prompt: string;
};

const BANK: Record<Section, Partial<Record<Level, QuestionData[]>>> = {
  grammar: {
    A0: grammarA0 as QuestionData[],
    A1: grammarA1 as QuestionData[],
    A2: grammarA2 as QuestionData[],
    B1: grammarB1 as QuestionData[],
    B2: grammarB2 as QuestionData[],
    C1: grammarC1 as QuestionData[],
  },
  reading: {},
  listening: {},
  writing: {},
  speaking: {},
};

export function getQuestions(section: Section, level: Level): QuestionData[] {
  const byLevel = BANK[section];
  return (byLevel[level] || byLevel["A0"] || []) as QuestionData[];
}

export function getReadingBank(level: Level): ReadingBank {
  const map: Partial<Record<Level, ReadingBank>> = {
    A0: readingA0 as ReadingBank,
    A1: readingA1 as ReadingBank,
    A2: readingA2 as ReadingBank,
    B1: readingB1 as ReadingBank,
    B2: readingB2 as ReadingBank,
    C1: readingC1 as ReadingBank,
  };
  return (map[level] || map["A0"]) as ReadingBank;
}

// Listening banks
import listeningA0 from "@/data/questions/listening.A0.json";
import listeningA1 from "@/data/questions/listening.A1.json";
import listeningA2 from "@/data/questions/listening.A2.json";
import listeningB1 from "@/data/questions/listening.B1.json";
import listeningB2 from "@/data/questions/listening.B2.json";
import listeningC1 from "@/data/questions/listening.C1.json";

export function getListeningBank(level: Level): ListeningBank {
  const map: Partial<Record<Level, ListeningBank>> = {
    A0: listeningA0 as ListeningBank,
    A1: listeningA1 as ListeningBank,
    A2: listeningA2 as ListeningBank,
    B1: listeningB1 as ListeningBank,
    B2: listeningB2 as ListeningBank,
    C1: listeningC1 as ListeningBank,
  };
  return (map[level] || map["A0"]) as ListeningBank;
}

// Writing banks
import writingA0 from "@/data/questions/writing.A0.json";
import writingA1 from "@/data/questions/writing.A1.json";
import writingA2 from "@/data/questions/writing.A2.json";
import writingB1 from "@/data/questions/writing.B1.json";
import writingB2 from "@/data/questions/writing.B2.json";
import writingC1 from "@/data/questions/writing.C1.json";

export function getWritingBank(level: Level): WritingBank {
  const map: Partial<Record<Level, WritingBank>> = {
    A0: writingA0 as WritingBank,
    A1: writingA1 as WritingBank,
    A2: writingA2 as WritingBank,
    B1: writingB1 as WritingBank,
    B2: writingB2 as WritingBank,
    C1: writingC1 as WritingBank,
  };
  return (map[level] || map["A0"]) as WritingBank;
}

// Speaking banks
import speakingA0 from "@/data/questions/speaking.A0.json";
import speakingA1 from "@/data/questions/speaking.A1.json";
import speakingA2 from "@/data/questions/speaking.A2.json";
import speakingB1 from "@/data/questions/speaking.B1.json";
import speakingB2 from "@/data/questions/speaking.B2.json";
import speakingC1 from "@/data/questions/speaking.C1.json";

export function getSpeakingBank(level: Level): SpeakingBank {
  const map: Partial<Record<Level, SpeakingBank>> = {
    A0: speakingA0 as SpeakingBank,
    A1: speakingA1 as SpeakingBank,
    A2: speakingA2 as SpeakingBank,
    B1: speakingB1 as SpeakingBank,
    B2: speakingB2 as SpeakingBank,
    C1: speakingC1 as SpeakingBank,
  };
  return (map[level] || map["A0"]) as SpeakingBank;
}
