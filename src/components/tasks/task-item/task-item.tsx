import { ActionButton } from '@/components/common/action-button/action-button';
import type { Task } from '@/types/task';
import { Pressable, Text, View } from 'react-native';
import styles from './task-item.styles';

type TaskItemProps = {
  task: Task; // the task we're dealing with
  textColor: string; // which text color the task is
  onPress: () => void; // tapping the task opens it
  onToggle: () => void; // tapping the checkbox flips finished / not finished
  onEdit: () => void;
  onDelete: () => void;
};

export function TaskItem({
  task,
  textColor,
  onPress,
  onToggle,
  onEdit,
  onDelete,
}: TaskItemProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.row}>
        {/* the checkbox has its own Pressable, so tapping it toggles instead of opening the task */}
        <Pressable
          onPress={onToggle}
          hitSlop={8} // makes the tap area a bit bigger than the emoji, easier on phones
          accessibilityRole="checkbox"
          accessibilityState={{ checked: task.isFinished }}
          accessibilityLabel={`Mark ${task.name} as ${task.isFinished ? 'not finished' : 'finished'}`}
        >
          <Text style={styles.checkbox}>{task.isFinished ? '✅' : '⬜'}</Text>
        </Pressable>
        <Text style={[styles.task, { color: textColor }]}>{task.name}</Text>
      </View>

      <View style={styles.actions}>
        <ActionButton variant="edit" onPress={onEdit} />
        <ActionButton variant="delete" onPress={onDelete} />
      </View>
    </Pressable>
  );
}
