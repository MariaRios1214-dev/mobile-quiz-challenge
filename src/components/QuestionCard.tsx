import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS } from '../../constants/colors';
import type { Question } from '../models/Question';

type QuestionCardProps = {
  question: Question;
  currentQuestion: number;
  totalQuestions: number;
  selectedIndex: number | null;
  revealAnswer: boolean;
  onSelectAnswer: (index: number) => void;
};

export default function QuestionCard({
  question,
  currentQuestion,
  totalQuestions,
  selectedIndex,
  revealAnswer,
  onSelectAnswer,
}: QuestionCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.counter}>
        Pregunta {currentQuestion} de {totalQuestions}
      </Text>

      <Text style={styles.prompt}>
        {question.prompt}
      </Text>

      <View style={styles.options}>
        {question.options.map(
          (option, index) => {
            const isSelected =
              selectedIndex === index;
            const isCorrect =
              question.correctIndex === index;
            const showCorrect =
              revealAnswer && isCorrect;
            const showWrong =
              revealAnswer &&
              isSelected &&
              !isCorrect;

            return (
              <Pressable
                key={`${question.id}-${option}`}
                style={[
                  styles.option,
                  isSelected &&
                    !revealAnswer &&
                    styles.optionSelected,
                  showCorrect &&
                    styles.optionCorrect,
                  showWrong &&
                    styles.optionWrong,
                ]}
                disabled={
                  selectedIndex !== null
                }
                onPress={() =>
                  onSelectAnswer(index)
                }
              >
                <Text style={styles.optionLabel}>
                  {String.fromCharCode(
                    65 + index
                  )}
                </Text>
                <Text style={styles.optionText}>
                  {option}
                </Text>
              </Pressable>
            );
          }
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 20,
    gap: 18,
    borderWidth: 1,
    borderColor: '#F3E8FF',
  },

  counter: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
  },

  prompt: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 30,
  },

  options: {
    gap: 12,
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 14,
    paddingVertical: 16,
    backgroundColor: '#FFF7ED',
  },

  optionSelected: {
    borderColor: COLORS.primary,
  },

  optionCorrect: {
    borderColor: '#16A34A',
    backgroundColor: '#DCFCE7',
  },

  optionWrong: {
    borderColor: '#DC2626',
    backgroundColor: '#FEE2E2',
  },

  optionLabel: {
    width: 28,
    height: 28,
    borderRadius: 14,
    textAlign: 'center',
    textAlignVertical: 'center',
    overflow: 'hidden',
    backgroundColor: COLORS.primary,
    color: COLORS.white,
    fontWeight: '700',
    lineHeight: 28,
  },

  optionText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
});
