import { database } from './database';

import type { ScoreRow } from '../models/Score';
import type { Difficulty } from '../models/Settings';

type SaveScoreInput = {
  profileId: number | null;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  difficulty: Difficulty;
  playedAt?: string;
};

export function saveScore({
  profileId,
  score,
  totalQuestions,
  correctAnswers,
  difficulty,
  playedAt = new Date().toISOString(),
}: SaveScoreInput) {
  const result = database.runSync(
    `
    INSERT INTO scores (
      profile_id,
      score,
      total_questions,
      correct_answers,
      difficulty,
      played_at
    )
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    profileId,
    score,
    totalQuestions,
    correctAnswers,
    difficulty,
    playedAt
  );

  return Number(result.lastInsertRowId);
}

export function getScores(limit = 10) {
  return database.getAllSync<ScoreRow>(
    `
    SELECT
      scores.*,
      profile.avatar AS player_avatar,
      profile.name AS player_name,
      profile.nickname AS player_nickname
    FROM scores
    LEFT JOIN profile
      ON profile.id = scores.profile_id
    ORDER BY scores.score DESC,
             scores.correct_answers DESC,
             scores.played_at DESC
    LIMIT ?
    `,
    limit
  );
}
