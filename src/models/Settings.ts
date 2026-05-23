export type Difficulty = 'easy' | 'medium' | 'hard';

export type GameTheme = 'classic' | 'sunset' | 'ocean';

export type Settings = {
  id: number;
  difficulty: Difficulty;
  question_count: number;
  time_per_question: number;
  theme: GameTheme;
};

export const DEFAULT_SETTINGS: Omit<Settings, 'id'> = {
  difficulty: 'easy',
  question_count: 5,
  time_per_question: 20,
  theme: 'classic',
};
