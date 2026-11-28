<<<<<<< Updated upstream
=======
import type { Task } from '@/types/task';
import { Pressable, Text, View } from 'react-native';
import styles from './task-item.styles';
>>>>>>> Stashed changes
import { ActionButton } from '@/components/common/action-button/action-button';
import type { Task } from '@/types/task';
import { Pressable, Text, View } from 'react-native';
import styles from './task-item.styles';

type TaskItemProps = {
  task: Task; // the task we're dealing with
  textColor: string; // which text color the task is
<<<<<<< Updated upstream
  onPress: () => void;
=======
  onToggle: () => void; // tapping the checkbox flips finished / not finished
>>>>>>> Stashed changes
  onEdit: () => void;
  onDelete: () => void;
};

export function TaskItem({
  task,
  textColor,
<<<<<<< Updated upstream
  onPress,
=======
  onToggle,
>>>>>>> Stashed changes
  onEdit,
  onDelete,
}: TaskItemProps) {
  return (
<<<<<<< Updated upstream
    <Pressable style={styles.container} onPress={onPress}>
      <Text style={[styles.task, { color: textColor }]}>
        {task.isFinished ? '✅' : '⬜'} {task.name}
      </Text>
=======
    <View style={styles.container}>
      <View style={styles.row}>
        {/* only the checkbox is tappable, it reports the tap with onToggle */}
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
>>>>>>> Stashed changes

      <View style={styles.actions}>
        <ActionButton variant="edit" onPress={onEdit} />
        <ActionButton variant="delete" onPress={onDelete} />
      </View>
    </Pressable>
  );
}
