import { Pressable, Text } from 'react-native';
import styles from './action-button.styles';

type ActionButtonVariant = 'create' | 'edit' | 'delete' | 'default';

interface ActionButtonProps {
  onPress: () => void;
  variant?: ActionButtonVariant;
  label?: string;
}
const defaultLabels: Record<ActionButtonVariant, string> = {
  create: 'Create',
  edit: 'Edit',
  delete: 'Delete',
  default: 'OK',
};

export function ActionButton({
  onPress,
  variant = 'default',
  label,
}: ActionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.text}>{label ?? defaultLabels[variant]}</Text>
    </Pressable>
  );
}
