import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../constants/colors";
import { useSettings } from "../../hooks/useSettings";
import AppHeader from "../../src/components/AppHeader";
import PrimaryButton from "../../src/components/PrimaryButton";
import StatusMessage from "../../src/components/StatusMessage";
import { AppTheme, Difficulty } from "../../src/models/Settings";

const difficultyOptions: {
  label: string;
  value: Difficulty;
}[] = [
  { label: "Fácil", value: "easy" },
  { label: "Media", value: "medium" },
  { label: "Difícil", value: "hard" },
];

const questionCountOptions = [5, 10, 15];

const timeOptions = [10, 20, 30];

const themeOptions: {
  label: string;
  value: AppTheme;
}[] = [
  { label: "Claro", value: "light" },
  { label: "Oscuro", value: "dark" },
];

export default function SettingsScreen() {
  const {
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
  } = useSettings();

  return (
    <View style={styles.container}>
      <AppHeader title="Configuración" />

      <ScrollView contentContainerStyle={styles.content}>
        <StatusMessage message={message} />

        <Text style={styles.description}>
          Personaliza las opciones del quiz. Estos datos se guardan en SQLite y
          luego serán utilizados por la pantalla de juego.
        </Text>

        <Text style={styles.label}>Dificultad</Text>
        <View style={styles.optionGroup}>
          {difficultyOptions.map((option) => (
            <Pressable
              key={option.value}
              style={[
                styles.optionButton,
                difficulty === option.value && styles.selectedOption,
              ]}
              onPress={() => setDifficulty(option.value)}
            >
              <Text
                style={[
                  styles.optionText,
                  difficulty === option.value && styles.selectedOptionText,
                ]}
              >
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Número de preguntas</Text>
        <View style={styles.optionGroup}>
          {questionCountOptions.map((option) => (
            <Pressable
              key={option}
              style={[
                styles.optionButton,
                questionCount === option && styles.selectedOption,
              ]}
              onPress={() => setQuestionCount(option)}
            >
              <Text
                style={[
                  styles.optionText,
                  questionCount === option && styles.selectedOptionText,
                ]}
              >
                {option}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Tiempo por pregunta</Text>
        <View style={styles.optionGroup}>
          {timeOptions.map((option) => (
            <Pressable
              key={option}
              style={[
                styles.optionButton,
                timePerQuestion === option && styles.selectedOption,
              ]}
              onPress={() => setTimePerQuestion(option)}
            >
              <Text
                style={[
                  styles.optionText,
                  timePerQuestion === option && styles.selectedOptionText,
                ]}
              >
                {option} s
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Tema visual</Text>
        <View style={styles.optionGroup}>
          {themeOptions.map((option) => (
            <Pressable
              key={option.value}
              style={[
                styles.optionButton,
                theme === option.value && styles.selectedOption,
              ]}
              onPress={() => setTheme(option.value)}
            >
              <Text
                style={[
                  styles.optionText,
                  theme === option.value && styles.selectedOptionText,
                ]}
              >
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <PrimaryButton
          title="Guardar configuración"
          onPress={handleSaveSettings}
        />
      </ScrollView>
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
    gap: 14,
  },
  description: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
    backgroundColor: COLORS.card,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 8,
  },
  optionGroup: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
  },
  selectedOption: {
    backgroundColor: COLORS.primary,
  },
  optionText: {
    color: COLORS.text,
    fontWeight: "600",
  },
  selectedOptionText: {
    color: COLORS.white,
  },
});
