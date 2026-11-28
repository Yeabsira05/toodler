import { ActionButton } from '@/components/common/action-button/action-button';
import type { Task } from '@/types/task';
import { Pressable, Text, View } from 'react-native';
import styles from './task-item.styles';
import { TaskCheckbox } from '@/components/tasks/task-checkbox/task-checkbox';

type TaskItemProps = {
  task: Task;
  textColor: string;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onToggleFinished: () => void;
};

export function TaskItem({
  task,
  textColor,
  onPress,
  onEdit,
  onDelete,
  onToggleFinished,
}: TaskItemProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <Text
        style={[
          styles.task,
          { color: textColor },
          task.isFinished && { textDecorationLine: 'line-through' },
        ]}
      >
        {task.name}
      </Text>

      <View style={styles.actions}>
        <TaskCheckbox
          checked={task.isFinished}
          taskName={task.name}
          onToggle={onToggleFinished}
        />
        <ActionButton variant="edit" onPress={onEdit} />
        <ActionButton variant="delete" onPress={onDelete} />
      </View>
    </Pressable>
  );
}
