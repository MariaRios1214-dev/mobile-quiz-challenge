import { useEffect, useState } from "react";
import { initDatabase } from "../src/database/database";
import { getSettings, saveSettings } from "../src/database/settingsRepository";
import { AppTheme, Difficulty } from "../src/models/Settings";

const defaultSettings = {
  difficulty: "medium" as Difficulty,
  question_count: 5,
  time_per_question: 20,
  theme: "light" as AppTheme,
};

export function useSettings() {
  const [difficulty, setDifficulty] = useState<Difficulty>(
    defaultSettings.difficulty,
  );
  const [questionCount, setQuestionCount] = useState(
    defaultSettings.question_count,
  );
  const [timePerQuestion, setTimePerQuestion] = useState(
    defaultSettings.time_per_question,
  );
  const [theme, setTheme] = useState<AppTheme>(defaultSettings.theme);
  const [message, setMessage] = useState("");

  useEffect(() => {
    initDatabase();

    const savedSettings = getSettings();

    if (savedSettings) {
      setDifficulty(savedSettings.difficulty);
      setQuestionCount(savedSettings.question_count);
      setTimePerQuestion(savedSettings.time_per_question);
      setTheme(savedSettings.theme);
    }
  }, []);

  function handleSaveSettings() {
    saveSettings({
      difficulty,
      question_count: questionCount,
      time_per_question: timePerQuestion,
      theme,
    });

    setMessage("✅ Configuración guardada correctamente");
  }

  return {
    difficulty,
    setDifficulty,
    questionCount,
    setQuestionCount,
    timePerQuestion,
    setTimePerQuestion,
    theme,
    setTheme,
    message,
    handleSaveSettings,
  };
}
