import type { Difficulty } from './Settings';

export type Question = {
  id: string;
  difficulty: Difficulty;
  prompt: string;
  options: string[];
  correctIndex: number;
};
