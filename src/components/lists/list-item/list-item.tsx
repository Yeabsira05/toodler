import { ActionButton } from '@/components/common/action-button/action-button';
import { useToodlerStore } from '@/stores/use-toodler-store';
import { getTextColor } from '@/styles/colors';
import type { List } from '@/types/list';
import { Pressable, Text, View } from 'react-native';
import styles from './list-item.styles';

type ListItemProps = {
  list: List;
  onPress: () => void; // tapping the list box opens the list
  onEdit: () => void;
  onDelete: () => void;
  onMove: () => void;
};

export function ListItem({
  list,
  onPress,
  onEdit,
  onDelete,
  onMove,
}: ListItemProps) {
  const allTasks = useToodlerStore((state) => state.tasks);
  // Find the tasks belonging to this list
  const tasks = allTasks.filter((task) => task.listId === list.id);
  // and then we count how many are finsihed
  const finishedCount = tasks.filter((task) => task.isFinished).length;

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, { backgroundColor: list.color }]}
    >
      <Text style={[styles.name, { color: getTextColor(list.color) }]}>
        {list.name}
      </Text>
      <Text style={{ color: getTextColor(list.color) }}>
        {tasks.length} tasks · {finishedCount} finished
      </Text>
      <View style={styles.actions}>
        <View style={styles.action}>
          <ActionButton variant="edit" onPress={onEdit} />
        </View>
        <View style={styles.action}>
          <ActionButton variant="edit" label="Move" onPress={onMove} />
        </View>
        <View style={styles.action}>
          <ActionButton variant="delete" onPress={onDelete} />
        </View>
      </View>
    </Pressable>
  );
}
