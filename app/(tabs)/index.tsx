import { useFocusEffect, useRouter } from 'expo-router';
import {
  useCallback,
  useEffect,
  useState,
} from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS } from '../../constants/colors';
import AppHeader from '../../src/components/AppHeader';
import PrimaryButton from '../../src/components/PrimaryButton';
import QuestionCard from '../../src/components/QuestionCard';
import Score from '../../src/components/Score';
import Timer from '../../src/components/Timer';
import { buildQuizQuestions } from '../../src/data/questions';
import { initDatabase } from '../../src/database/database';
import { getProfile } from '../../src/database/profileRepository';
import { getSettings } from '../../src/database/settingsRepository';
import type { Question } from '../../src/models/Question';
import type { Profile } from '../../src/models/Profile';
import {
  DEFAULT_SETTINGS,
  type Settings,
} from '../../src/models/Settings';

export default function QuizScreen() {
  const router = useRouter();
  const [profile, setProfile] =
    useState<Profile | null>(null);
  const [settings, setSettings] =
    useState<Settings>({
      id: 1,
      ...DEFAULT_SETTINGS,
    });
  const [questions, setQuestions] = useState<
    Question[]
  >([]);
  const [currentIndex, setCurrentIndex] =
    useState(0);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] =
    useState(0);
  const [remainingTime, setRemainingTime] =
    useState(DEFAULT_SETTINGS.time_per_question);
  const [startedAt, setStartedAt] = useState(
    Date.now()
  );
  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);
  const [revealAnswer, setRevealAnswer] =
    useState(false);
  const [isLoading, setIsLoading] =
    useState(true);

  const loadGame = useCallback(() => {
    initDatabase();

    const nextProfile = getProfile();
    const nextSettings = getSettings();
    const nextQuestions = buildQuizQuestions(
      nextSettings.difficulty,
      nextSettings.question_count
    );

    setProfile(nextProfile);
    setSettings(nextSettings);
    setQuestions(nextQuestions);
    setCurrentIndex(0);
    setScore(0);
    setCorrectAnswers(0);
    setRemainingTime(
      nextSettings.time_per_question
    );
    setStartedAt(Date.now());
    setSelectedIndex(null);
    setRevealAnswer(false);
    setIsLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadGame();
    }, [loadGame])
  );

  useEffect(() => {
    if (
      isLoading ||
      questions.length === 0 ||
      selectedIndex !== null
    ) {
      return;
    }

    if (remainingTime <= 0) {
      handleAnswer(null);
      return;
    }

    const timeoutId = setTimeout(() => {
      setRemainingTime((currentTime) =>
        currentTime - 1
      );
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [
    handleAnswer,
    isLoading,
    questions.length,
    remainingTime,
    selectedIndex,
  ]);

  const currentQuestion = questions[currentIndex];
  const playerLabel =
    profile?.nickname ??
    profile?.name ??
    'Invitado';

  const handleAnswer = useCallback(
    (answerIndex: number | null) => {
      if (
        !currentQuestion ||
        selectedIndex !== null
      ) {
        return;
      }

      const isCorrect =
        answerIndex ===
        currentQuestion.correctIndex;

      if (answerIndex !== null) {
        setSelectedIndex(answerIndex);
        setRevealAnswer(true);
      }

      const nextScore =
        score + (isCorrect ? 10 : 0);
      const nextCorrectAnswers =
        correctAnswers + (isCorrect ? 1 : 0);
      const isLastQuestion =
        currentIndex ===
        questions.length - 1;

      setScore(nextScore);
      setCorrectAnswers(nextCorrectAnswers);

      setTimeout(() => {
        if (isLastQuestion) {
          const elapsedSeconds = Math.max(
            1,
            Math.floor(
              (Date.now() - startedAt) / 1000
            )
          );

          router.push({
            pathname: '/result',
            params: {
              score: String(nextScore),
              correctAnswers: String(
                nextCorrectAnswers
              ),
              totalQuestions: String(
                questions.length
              ),
              elapsedSeconds: String(
                elapsedSeconds
              ),
            },
          });

          return;
        }

        setCurrentIndex((value) => value + 1);
        setRemainingTime(
          settings.time_per_question
        );
        setSelectedIndex(null);
        setRevealAnswer(false);
      }, answerIndex === null ? 250 : 700);
    },
    [
      correctAnswers,
      currentIndex,
      currentQuestion,
      questions.length,
      router,
      score,
      selectedIndex,
      settings.time_per_question,
      startedAt,
    ]
  );

  if (isLoading) {
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
        />
        <Text style={styles.loadingText}>
          Cargando quiz...
        </Text>
      </View>
    );
  }

  if (!currentQuestion) {
    return (
      <View style={styles.loadingScreen}>
        <Text style={styles.loadingText}>
          No hay preguntas para la
          configuracion actual.
        </Text>
        <PrimaryButton
          title="Recargar quiz"
          onPress={loadGame}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader title="Quiz" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            {profile?.avatar
              ? `${profile.avatar} `
              : ''}
            Bienvenido {playerLabel}
          </Text>
          <Text style={styles.heroSubtitle}>
            Dificultad {settings.difficulty} -{' '}
            {settings.question_count} preguntas
            - {settings.time_per_question}s por
            ronda
          </Text>
        </View>

        <Score
          score={score}
          correctAnswers={correctAnswers}
          currentQuestion={currentIndex + 1}
          totalQuestions={questions.length}
          playerLabel={playerLabel}
        />

        <Timer
          remainingTime={remainingTime}
          totalTime={
            settings.time_per_question
          }
        />

        <QuestionCard
          question={currentQuestion}
          currentQuestion={currentIndex + 1}
          totalQuestions={questions.length}
          selectedIndex={selectedIndex}
          revealAnswer={revealAnswer}
          onSelectAnswer={handleAnswer}
        />

        <Text style={styles.helpText}>
          Cada respuesta correcta suma 10
          puntos. Si el tiempo se acaba,
          avanzas sin puntuar.
        </Text>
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
    padding: 20,
    gap: 18,
    paddingBottom: 28,
  },

  heroCard: {
    backgroundColor: '#2D1B69',
    borderRadius: 24,
    padding: 20,
    gap: 10,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '800',
  },

  heroSubtitle: {
    color: '#DDD6FE',
    fontSize: 15,
    lineHeight: 22,
  },

  helpText: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },

  loadingScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    padding: 24,
    gap: 16,
  },

  loadingText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
