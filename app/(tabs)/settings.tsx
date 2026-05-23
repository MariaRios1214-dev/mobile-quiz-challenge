import { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS } from '../../constants/colors';
import AppHeader from '../../src/components/AppHeader';
import PrimaryButton from '../../src/components/PrimaryButton';
import StatusMessage from '../../src/components/StatusMessage';
import { initDatabase } from '../../src/database/database';
import {
  getSettings,
  saveSettings,
} from '../../src/database/settingsRepository';
import {
  DEFAULT_SETTINGS,
  type Difficulty,
  type GameTheme,
} from '../../src/models/Settings';

const DIFFICULTY_OPTIONS: Difficulty[] = [
  'easy',
  'medium',
  'hard',
];

const QUESTION_COUNT_OPTIONS = [5, 7, 10];
const TIMER_OPTIONS = [10, 20, 30];
const THEME_OPTIONS: GameTheme[] = [
  'classic',
  'sunset',
  'ocean',
];

export default function SettingsScreen() {
  const [difficulty, setDifficulty] =
    useState<Difficulty>(
      DEFAULT_SETTINGS.difficulty
    );
  const [questionCount, setQuestionCount] =
    useState(
      DEFAULT_SETTINGS.question_count
    );
  const [timePerQuestion, setTimePerQuestion] =
    useState(
      DEFAULT_SETTINGS.time_per_question
    );
  const [theme, setTheme] = useState<GameTheme>(
    DEFAULT_SETTINGS.theme
  );
  const [message, setMessage] = useState('');

  useEffect(() => {
    initDatabase();

    const settings = getSettings();

    setDifficulty(settings.difficulty);
    setQuestionCount(settings.question_count);
    setTimePerQuestion(
      settings.time_per_question
    );
    setTheme(settings.theme);
  }, []);

  function handleSaveSettings() {
    saveSettings({
      difficulty,
      question_count: questionCount,
      time_per_question: timePerQuestion,
      theme,
    });

    setMessage(
      'Configuracion guardada correctamente'
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader title="Configuracion" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <StatusMessage message={message} />

        <OptionGroup
          title="Dificultad"
          helperText="Define el nivel de las preguntas."
          options={DIFFICULTY_OPTIONS}
          selectedValue={difficulty}
          onSelect={(value) =>
            setDifficulty(value as Difficulty)
          }
        />

        <OptionGroup
          title="Cantidad de preguntas"
          helperText="Cuantas rondas quieres jugar por partida."
          options={QUESTION_COUNT_OPTIONS}
          selectedValue={questionCount}
          onSelect={(value) =>
            setQuestionCount(value as number)
          }
        />

        <OptionGroup
          title="Tiempo por pregunta"
          helperText="Segundos disponibles para responder."
          options={TIMER_OPTIONS}
          selectedValue={timePerQuestion}
          onSelect={(value) =>
            setTimePerQuestion(value as number)
          }
        />

        <OptionGroup
          title="Tema"
          helperText="Se guarda para futuras variantes visuales del juego."
          options={THEME_OPTIONS}
          selectedValue={theme}
          onSelect={(value) =>
            setTheme(value as GameTheme)
          }
        />

        <PrimaryButton
          title="Guardar configuracion"
          onPress={handleSaveSettings}
        />
      </ScrollView>
    </View>
  );
}

type OptionValue =
  | Difficulty
  | GameTheme
  | number;

type OptionGroupProps = {
  title: string;
  helperText: string;
  options: OptionValue[];
  selectedValue: OptionValue;
  onSelect: (value: OptionValue) => void;
};

function OptionGroup({
  title,
  helperText,
  options,
  selectedValue,
  onSelect,
}: OptionGroupProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>
        {title}
      </Text>
      <Text style={styles.sectionHelper}>
        {helperText}
      </Text>

      <View style={styles.chipsRow}>
        {options.map((option) => {
          const isSelected =
            selectedValue === option;
          const suffix =
            title === 'Tiempo por pregunta' &&
            typeof option === 'number'
              ? 's'
              : '';

          return (
            <Pressable
              key={String(option)}
              style={[
                styles.chip,
                isSelected &&
                  styles.chipSelected,
              ]}
              onPress={() => onSelect(option)}
            >
              <Text
                style={[
                  styles.chipText,
                  isSelected &&
                    styles.chipTextSelected,
                ]}
              >
                {String(option)}
                {suffix}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: 24,
    gap: 18,
  },

  section: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 18,
    gap: 10,
    borderWidth: 1,
    borderColor: '#F3E8FF',
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
  },

  sectionHelper: {
    color: COLORS.inactive,
    fontSize: 14,
    lineHeight: 20,
  },

  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  chip: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FFF7ED',
  },

  chipSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },

  chipText: {
    color: COLORS.text,
    fontWeight: '700',
    textTransform: 'capitalize',
  },

  chipTextSelected: {
    color: COLORS.white,
  },
});
