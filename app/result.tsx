import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS } from '../constants/colors';
import AppHeader from '../src/components/AppHeader';
import PrimaryButton from '../src/components/PrimaryButton';
import ScoreTable from '../src/components/ScoreTable';
import { initDatabase } from '../src/database/database';
import { getProfile } from '../src/database/profileRepository';
import {
  getScores,
  saveScore,
} from '../src/database/scoreRepository';
import { getSettings } from '../src/database/settingsRepository';
import type { Profile } from '../src/models/Profile';
import type { ScoreRow } from '../src/models/Score';
import {
  DEFAULT_SETTINGS,
  type Settings,
} from '../src/models/Settings';

function getNumberParam(
  value: string | string[] | undefined
) {
  const normalizedValue = Array.isArray(value)
    ? value[0]
    : value;

  return Number(normalizedValue ?? 0);
}

export default function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const score = getNumberParam(params.score);
  const correctAnswers = getNumberParam(
    params.correctAnswers
  );
  const totalQuestions = getNumberParam(
    params.totalQuestions
  );
  const elapsedSeconds = getNumberParam(
    params.elapsedSeconds
  );
  const hasSavedScore = useRef(false);
  const [profile, setProfile] =
    useState<Profile | null>(null);
  const [settings, setSettings] =
    useState<Settings>({
      id: 1,
      ...DEFAULT_SETTINGS,
    });
  const [scores, setScores] = useState<
    ScoreRow[]
  >([]);

  useEffect(() => {
    initDatabase();

    const nextProfile = getProfile();
    const nextSettings = getSettings();

    setProfile(nextProfile);
    setSettings(nextSettings);

    if (
      totalQuestions > 0 &&
      !hasSavedScore.current
    ) {
      saveScore({
        profileId: nextProfile?.id ?? null,
        score,
        totalQuestions,
        correctAnswers,
        difficulty: nextSettings.difficulty,
      });

      hasSavedScore.current = true;
    }

    setScores(getScores());
  }, [
    correctAnswers,
    score,
    totalQuestions,
  ]);

  const accuracy = totalQuestions
    ? Math.round(
        (correctAnswers / totalQuestions) *
          100
      )
    : 0;
  const playerName =
    profile?.nickname ??
    profile?.name ??
    'Invitado';

  return (
    <View style={styles.container}>
      <AppHeader title="Resultado" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.summaryCard}>
          <Text style={styles.summaryEyebrow}>
            Partida terminada
          </Text>
          <Text style={styles.summaryTitle}>
            {profile?.avatar
              ? `${profile.avatar} `
              : ''}
            {playerName}
          </Text>
          <Text style={styles.summarySubtitle}>
            Dificultad {settings.difficulty} -{' '}
            {settings.question_count} preguntas
            configuradas
          </Text>

          <View style={styles.scoreBadge}>
            <Text style={styles.scoreLabel}>
              Score final
            </Text>
            <Text style={styles.scoreValue}>
              {score}
            </Text>
          </View>
        </View>

        <View style={styles.metricsRow}>
          <MetricCard
            label="Aciertos"
            value={`${correctAnswers}/${totalQuestions}`}
          />
          <MetricCard
            label="Precision"
            value={`${accuracy}%`}
          />
          <MetricCard
            label="Tiempo"
            value={`${elapsedSeconds}s`}
          />
          <MetricCard
            label="Tema"
            value={settings.theme}
          />
        </View>

        <ScoreTable scores={scores} />

        <View style={styles.actions}>
          <PrimaryButton
            title="Jugar otra vez"
            onPress={() =>
              router.replace('/')
            }
          />
          <PrimaryButton
            title="Ir a configuracion"
            onPress={() =>
              router.replace(
                '/(tabs)/settings'
              )
            }
          />
        </View>
      </ScrollView>
    </View>
  );
}

type MetricCardProps = {
  label: string;
  value: string;
};

function MetricCard({
  label,
  value,
}: MetricCardProps) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricLabel}>
        {label}
      </Text>
      <Text style={styles.metricValue}>
        {value}
      </Text>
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
    paddingBottom: 32,
  },

  summaryCard: {
    backgroundColor: '#1F1147',
    borderRadius: 24,
    padding: 20,
    gap: 10,
  },

  summaryEyebrow: {
    color: '#C4B5FD',
    textTransform: 'uppercase',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 1,
  },

  summaryTitle: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '800',
  },

  summarySubtitle: {
    color: '#DDD6FE',
    fontSize: 15,
    lineHeight: 22,
  },

  scoreBadge: {
    marginTop: 8,
    backgroundColor: '#F97316',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignSelf: 'flex-start',
    gap: 4,
  },

  scoreLabel: {
    color: COLORS.white,
    fontWeight: '700',
    textTransform: 'uppercase',
    fontSize: 12,
  },

  scoreValue: {
    color: COLORS.white,
    fontSize: 36,
    fontWeight: '900',
  },

  metricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  metricCard: {
    flexBasis: '47%',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F3E8FF',
    padding: 16,
    gap: 8,
  },

  metricLabel: {
    color: COLORS.inactive,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },

  metricValue: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
    textTransform: 'capitalize',
  },

  actions: {
    gap: 12,
  },
});
