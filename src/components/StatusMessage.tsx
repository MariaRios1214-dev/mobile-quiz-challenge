import {
    StyleSheet,
    Text,
    View,
} from 'react-native';


type StatusMessageProps = {
  message: string;
};

export default function StatusMessage({
  message,
}: StatusMessageProps) {
  if (!message) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#DCFCE7',
    borderWidth: 1,
    borderColor: '#22C55E',
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
  },

  text: {
    color: '#166534',
    fontWeight: '600',
    textAlign: 'center',
  },
});