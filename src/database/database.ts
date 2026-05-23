import * as SQLite from 'expo-sqlite';

export const database = SQLite.openDatabaseSync(
  'mobile_quiz.db'
);

export function initDatabase() {
  database.execSync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      nickname TEXT NOT NULL,
      avatar TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY NOT NULL,
      difficulty TEXT NOT NULL,
      question_count INTEGER NOT NULL,
      time_per_question INTEGER NOT NULL,
      theme TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS scores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      profile_id INTEGER,
      score INTEGER NOT NULL,
      total_questions INTEGER NOT NULL,
      correct_answers INTEGER NOT NULL,
      difficulty TEXT NOT NULL,
      played_at TEXT NOT NULL
    );

    INSERT OR IGNORE INTO settings (
      id,
      difficulty,
      question_count,
      time_per_question,
      theme
    )
    VALUES (1, 'easy', 5, 20, 'classic');
  `);
}
