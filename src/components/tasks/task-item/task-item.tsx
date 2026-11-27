import { Task } from '@/types/task';
import { Text } from 'react-native';
import styles from './styles';

type TaskItemProps = {
  task: Task; // the task we're dealing with
  textColor: string; // which text color the task is
};

export function TaskItem({ task, textColor }: TaskItemProps) {
  return (
    <Text style={[styles.task, { color: textColor }]}>
      {task.isFinished ? '✅' : '⬜'} {task.name}
    </Text>
  );
}
