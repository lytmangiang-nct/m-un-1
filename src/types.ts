export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export type GameState = 'START' | 'QUIZ' | 'RESULT';

export interface Score {
  points: number;
  totalQuestions: number;
  timeSpent: number;
}

export interface LeaderboardEntry {
  name: string;
  className: string;
  points: number;
  timeSpent: number;
  date: string;
}
