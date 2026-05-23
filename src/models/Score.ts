import type { Difficulty } from './Settings';

export type ScoreRecord = {
  id: number;
  profile_id: number | null;
  score: number;
  total_questions: number;
  correct_answers: number;
  difficulty: Difficulty;
  played_at: string;
};

export type ScoreRow = ScoreRecord & {
  player_avatar: string | null;
  player_name: string | null;
  player_nickname: string | null;
};
