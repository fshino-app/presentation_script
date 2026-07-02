export interface UsefulPhrase {
  english: string;
  japanese: string;
}

export interface StructureStep {
  stepNumber: number;
  sectionName: string;
  purpose: string;
  details: string;
  usefulPhrases: UsefulPhrase[];
}

export interface KeyVocabulary {
  word: string;
  meaning: string;
  example: string;
}

export interface PresentationStructureResponse {
  topic: string;
  suggestedTitle: string;
  structure: StructureStep[];
  keyVocabulary: KeyVocabulary[];
  overallTips: string[];
}

export interface ImprovementDetail {
  original: string;
  revised: string;
  explanation: string;
  category: "grammar" | "expression" | "tone" | "other";
}

export interface VocabularyUpgrade {
  originalWord: string;
  recommendedWord: string;
  reason: string;
}

export interface ProofreadResponse {
  revisedText: string;
  improvements: ImprovementDetail[];
  generalFeedback: string;
  vocabularyUpgrades: VocabularyUpgrade[];
}

export interface SentenceCheckAlternative {
  sentence: string;
  nuance: string;
}

export interface SentenceCheckResponse {
  originalSentence: string;
  correctedSentence: string;
  explanation: string;
  alternatives: SentenceCheckAlternative[];
}

export type PresentationStyle = "standard" | "problem-solution" | "comparison";
export type ProofreadFocus = "general" | "formal" | "concise" | "persuasive";
export type EnglishLevel = 1 | 2 | 3;
