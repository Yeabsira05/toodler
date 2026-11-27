import type { Task } from '@/types/task';
import { Text, View } from 'react-native';
import styles from './task-item.styles';
import { ActionButton } from '@/components/common/action-button/action-button';

type TaskItemProps = {
  task: Task; // the task we're dealing with
  textColor: string; // which text color the task is
  onEdit: () => void;
  onDelete: () => void;
};

export function TaskItem({ task, textColor, onEdit, onDelete }: TaskItemProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.task, { color: textColor }]}>
        {task.isFinished ? '✅' : '⬜'} {task.name}
      </Text>

      <View style={styles.actions}>
        <ActionButton variant="edit" onPress={onEdit} />
        <ActionButton variant="delete" onPress={onDelete} />
      </View>
    </View>
  );
}
