import { database } from './database';

import {
  DEFAULT_SETTINGS,
  type Settings,
} from '../models/Settings';

export function getSettings(): Settings {
  const result = database.getFirstSync<Settings>(
    'SELECT * FROM settings WHERE id = 1'
  );

  if (result) {
    return result;
  }

  saveSettings(DEFAULT_SETTINGS);

  return {
    id: 1,
    ...DEFAULT_SETTINGS,
  };
}

export function saveSettings(
  settings: Omit<Settings, 'id'>
) {
  const existingSettings = database.getFirstSync<Settings>(
    'SELECT * FROM settings WHERE id = 1'
  );

  if (existingSettings) {
    database.runSync(
      `
      UPDATE settings
      SET difficulty = ?,
          question_count = ?,
          time_per_question = ?,
          theme = ?
      WHERE id = 1
      `,
      settings.difficulty,
      settings.question_count,
      settings.time_per_question,
      settings.theme
    );

    return;
  }

  database.runSync(
    `
    INSERT INTO settings (
      id,
      difficulty,
      question_count,
      time_per_question,
      theme
    )
    VALUES (1, ?, ?, ?, ?)
    `,
    settings.difficulty,
    settings.question_count,
    settings.time_per_question,
    settings.theme
  );
}
