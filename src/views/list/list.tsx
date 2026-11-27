import { EmptyMessage } from '@/components/common/empty-message/empty-message';
import { TaskItem } from '@/components/tasks/task-item/task-item';
import { useToodlerStore } from '@/stores/use-toodler-store';
import { getTextColor } from '@/styles/colors';
import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, Text } from 'react-native';
import styles from './style';

// One list, showing all of its tasks. Opened by tapping a list on a board.

export function ListScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // gets id from URL
  const listId = Number(id); // '1' as text -> 1 as nr

  const allLists = useToodlerStore((state) => state.lists);
  const allTasks = useToodlerStore((state) => state.tasks);

  // same idea as the board screen: find = the one list, filter = its tasks
  const list = allLists.find((l) => l.id === listId);
  const tasks = allTasks.filter((t) => t.listId === listId);

  if (!list) {
    // id not valid, or the list was deleted
    return <Text>List not found</Text>;
  }

  // black or white text, whichever is readable on this list's colour
  const textColor = getTextColor(list.color);

  // the whole screen is the list's colour, and FlatList draws each task
  return (
    <>
      <Stack.Screen options={{ title: list.name }} />
      <FlatList
        style={[styles.container, { backgroundColor: list.color }]}
        contentContainerStyle={styles.content}
        data={tasks}
        keyExtractor={(task) => String(task.id)}
        renderItem={({ item: task }) => (
          <TaskItem task={task} textColor={textColor} />
        )}
        ListEmptyComponent={
          <EmptyMessage message="No tasks in this list yet!" />
        }
      />
    </>
  );
}
