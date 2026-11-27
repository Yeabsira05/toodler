import { Text, View } from 'react-native';
import styles from './empty-message.styles';

interface EmptyMessageProps {
  message: string;
}

export function EmptyMessage({ message }: EmptyMessageProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}
