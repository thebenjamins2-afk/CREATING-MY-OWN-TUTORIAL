export type CategoryType =
  | 'cocina'
  | 'tecnologia'
  | 'limpieza'
  | 'manualidades'
  | 'personal'
  | 'oficina'
  | 'generales'
  | 'phrasal';

export interface Verb {
  id: string;
  english: string;
  spanish: string;
  category: CategoryType;
  level: 'principiante' | 'intermedio' | 'avanzado';
  exampleEn: string;
  exampleEs: string;
  past?: string;
  participle?: string;
  phrasalVerb?: boolean;
  iconName?: string;
  phonetic?: string;
  imageUrl?: string;
  audioText?: string;
  tips?: string;
}

export interface GrammarStep {
  id: number;
  title: string;
  subtitle: string;
  whyImportant: string;
  formula?: string;
  explanation: string;
  goldenRule: {
    incorrect: string;
    correct: string;
    note: string;
  };
  examples: {
    en: string;
    es: string;
  }[];
  usefulPhrases?: {
    phrase: string;
    translation: string;
  }[];
}

export interface ExerciseItem {
  id: string;
  stepId: number;
  promptEs: string;
  sentenceWithBlank: string;
  correctAnswer: string;
  options?: string[];
  explanation: string;
  type: 'fill-blank' | 'choose-option' | 'replace-pronoun' | 'order-sequence' | 'translate';
}

export interface TutorialSample {
  id: string;
  title: string;
  titleEs: string;
  category: string;
  intro: { en: string; es: string };
  steps: { number: number; en: string; es: string; audioText: string }[];
  warning?: { en: string; es: string };
  closing: { en: string; es: string };
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  requirement: string;
}

export interface UserProgress {
  xp: number;
  level: number;
  streak: number;
  lastPracticeDate: string;
  masteredVerbIds: string[];
  favoriteVerbIds: string[];
  practiceStats: {
    totalPracticed: number;
    correctAnswers: number;
    sentencesCreated: number;
    listeningScore: number;
    memoryGamesWon: number;
    exercisesCompleted: number;
  };
  unlockedBadges: string[];
  notificationsEnabled: boolean;
  dailyNotificationTime: string;
  customTutorials: {
    id: string;
    title: string;
    content: string;
    feedback?: string;
    score?: number;
    createdAt: string;
  }[];
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  levelGoal: 'A2' | 'A1' | 'B1';
  createdAt: string;
}

export type ViewMode =
  | 'categories'
  | 'verbs'
  | 'flashcards'
  | 'quiz'
  | 'memory-game'
  | 'listening'
  | 'grammar'
  | 'tutorials'
  | 'tutorial-workshop'
  | 'progress';
