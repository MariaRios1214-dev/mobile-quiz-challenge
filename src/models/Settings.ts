export type Difficulty = "easy" | "medium" | "hard";

export type AppTheme = "light" | "dark";

export interface Settings {
  id: number;
  difficulty: Difficulty;
  question_count: number;
  time_per_question: number;
  theme: AppTheme;
}
