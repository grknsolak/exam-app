export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  category?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  timeLimit: number; // in minutes
  passingScore: number; // percentage
  category?: string;
  createdAt: Date;
}

export interface ExamResult {
  examId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  timeSpent: number; // in seconds
  completedAt: Date;
  answers: Answer[];
}

export interface Answer {
  questionId: string;
  selectedOption: number;
  isCorrect: boolean;
  timeSpent: number; // in seconds
}

export interface User {
  id: string;
  name: string;
  email: string;
  examHistory: ExamResult[];
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: 'en' | 'tr';
  notifications: boolean;
  soundEnabled: boolean;
}

export type RootStackParamList = {
  Login: undefined;
  Menu: undefined;
  Home: undefined;
  Exam: { examId: string; randomExam?: Exam };
  Results: { result: ExamResult };
  Settings: undefined;
  ExamList: undefined;
  QuestionReview: { examId: string };
};
