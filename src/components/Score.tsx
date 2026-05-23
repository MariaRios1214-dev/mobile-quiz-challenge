import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS } from '../../constants/colors';

type ScoreProps = {
  score: number;
  correctAnswers: number;
  currentQuestion: number;
  totalQuestions: number;
  playerLabel: string;
};

export default function Score({
  score,
  correctAnswers,
  currentQuestion,
  totalQuestions,
  playerLabel,
}: ScoreProps) {
  return (
    <View style={styles.container}>
      <View style={styles.statCard}>
        <Text style={styles.caption}>Jugador</Text>
        <Text style={styles.value}>
          {playerLabel}
        </Text>
      </View>

      <View style={styles.statCard}>
        <Text style={styles.caption}>Score</Text>
        <Text style={styles.value}>
          {score}
        </Text>
      </View>

      <View style={styles.statCard}>
        <Text style={styles.caption}>Aciertos</Text>
        <Text style={styles.value}>
          {correctAnswers}
        </Text>
      </View>

      <View style={styles.statCard}>
        <Text style={styles.caption}>Pregunta</Text>
        <Text style={styles.value}>
          {currentQuestion}/{totalQuestions}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  statCard: {
    flexBasis: '47%',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E9D5FF',
    padding: 14,
    gap: 6,
  },

  caption: {
    color: COLORS.inactive,
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
  },

  value: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
  },
});
