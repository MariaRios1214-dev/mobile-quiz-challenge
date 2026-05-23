import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS } from '../../constants/colors';
import type { ScoreRow } from '../models/Score';

type ScoreTableProps = {
  scores: ScoreRow[];
};

function formatDate(dateValue: string) {
  return new Intl.DateTimeFormat(
    'es-CO',
    {
      dateStyle: 'short',
      timeStyle: 'short',
    }
  ).format(new Date(dateValue));
}

function getPlayerName(score: ScoreRow) {
  return (
    score.player_nickname ??
    score.player_name ??
    'Invitado'
  );
}

export default function ScoreTable({
  scores,
}: ScoreTableProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Tabla de scores
      </Text>

      <View style={styles.headerRow}>
        <Text style={[styles.headerCell, styles.rankCell]}>
          #
        </Text>
        <View style={styles.playerHeaderCell}>
          <Text style={styles.headerCell}>
            Jugador
          </Text>
        </View>
        <Text style={[styles.headerCell, styles.scoreCell]}>
          Score
        </Text>
      </View>

      {scores.length === 0 ? (
        <Text style={styles.emptyState}>
          Aun no hay resultados guardados.
        </Text>
      ) : (
        scores.map((score, index) => (
          <View
            key={score.id}
            style={styles.dataRow}
          >
            <Text
              style={[
                styles.dataCell,
                styles.rankCell,
              ]}
            >
              {index + 1}
            </Text>
            <View style={styles.playerCell}>
              <Text style={styles.playerName}>
                {getPlayerName(score)}
              </Text>
              <Text style={styles.playerMeta}>
                {score.difficulty} -{' '}
                {formatDate(score.played_at)}
              </Text>
            </View>
            <Text
              style={[
                styles.dataCell,
                styles.scoreCell,
                styles.scoreValue,
              ]}
            >
              {score.score}
            </Text>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F3E8FF',
    padding: 18,
    gap: 14,
  },

  title: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '700',
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },

  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },

  headerCell: {
    color: COLORS.inactive,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },

  dataCell: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
  },

  rankCell: {
    width: 28,
  },

  playerCell: {
    flex: 1,
    gap: 2,
  },

  playerHeaderCell: {
    flex: 1,
  },

  scoreCell: {
    width: 54,
    textAlign: 'right',
  },

  playerName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },

  playerMeta: {
    color: COLORS.inactive,
    fontSize: 12,
    fontWeight: '500',
  },

  scoreValue: {
    color: COLORS.primary,
    fontWeight: '800',
  },

  emptyState: {
    color: COLORS.inactive,
    fontSize: 15,
    textAlign: 'center',
    paddingVertical: 12,
  },
});
