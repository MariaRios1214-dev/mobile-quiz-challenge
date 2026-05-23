import { Settings } from "../models/Settings";
import { database } from "./database";

export function getSettings(): Settings | null {
  const result = database.getFirstSync<Settings>(
    "SELECT * FROM settings WHERE id = 1",
  );

  return result ?? null;
}

export function saveSettings(settings: Omit<Settings, "id">) {
  const existingSettings = getSettings();

  if (existingSettings) {
    database.runSync(
      `
      UPDATE settings
      SET difficulty = ?, question_count = ?, time_per_question = ?, theme = ?
      WHERE id = 1
      `,
      settings.difficulty,
      settings.question_count,
      settings.time_per_question,
      settings.theme,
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
    settings.theme,
  );
}
