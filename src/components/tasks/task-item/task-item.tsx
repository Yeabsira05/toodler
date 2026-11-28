import { ActionButton } from '@/components/common/action-button/action-button';
import type { Task } from '@/types/task';
import { Pressable, Text, View } from 'react-native';
import styles from './task-item.styles';

type TaskItemProps = {
  task: Task; // the task we're dealing with
  textColor: string; // which text color the task is
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export function TaskItem({
  task,
  textColor,
  onPress,
  onEdit,
  onDelete,
}: TaskItemProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <Text style={[styles.task, { color: textColor }]}>
        {task.isFinished ? '✅' : '⬜'} {task.name}
      </Text>

      <View style={styles.actions}>
        <ActionButton variant="edit" onPress={onEdit} />
        <ActionButton variant="delete" onPress={onDelete} />
      </View>
    </Pressable>
  );
}
