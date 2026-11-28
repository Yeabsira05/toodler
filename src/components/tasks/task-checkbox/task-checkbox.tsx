import { Pressable, Text } from 'react-native';
import styles from './task-checkbox.styles';

type TaskCheckboxProps = {
  checked: boolean;
  taskName: string;
  onToggle: () => void;
};

export function TaskCheckbox({
  checked,
  taskName,
  onToggle,
}: TaskCheckboxProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={`Mark ${taskName} as ${
        checked ? 'unfinished' : 'finished'
      }`}
      onPress={(event) => {
        event.stopPropagation();
        onToggle();
      }}
      style={({ pressed }) => [styles.checkbox, pressed && styles.pressed]}
    >
      <Text style={styles.symbol}>{checked ? '✅' : '⬜'}</Text>
    </Pressable>
  );
}
