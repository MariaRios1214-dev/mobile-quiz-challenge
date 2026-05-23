import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS } from '../../constants/colors';

type TimerProps = {
  remainingTime: number;
  totalTime: number;
};

export default function Timer({
  remainingTime,
  totalTime,
}: TimerProps) {
  const progress = Math.max(
    0,
    Math.min(1, remainingTime / totalTime)
  );

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Tiempo</Text>
        <Text style={styles.value}>
          {remainingTime}s
        </Text>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${progress * 100}%`,
              backgroundColor:
                remainingTime <= 5
                  ? '#DC2626'
                  : COLORS.primary,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  label: {
    color: COLORS.text,
    fontWeight: '600',
    fontSize: 15,
  },

  value: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 16,
  },

  track: {
    height: 10,
    borderRadius: 999,
    backgroundColor: '#FBCFE8',
    overflow: 'hidden',
  },

  fill: {
    height: '100%',
    borderRadius: 999,
  },
});
