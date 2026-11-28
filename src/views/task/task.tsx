import { ActionButton } from '@/components/common/action-button/action-button';
import { PickerModal } from '@/components/common/picker-modal/picker-modal';
import { useToodlerStore } from '@/stores/use-toodler-store';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import styles from './task.styles';

export function TaskView() {
  const { id } = useLocalSearchParams<{ id: string }>(); // gets id from URL
  const taskId = Number(id);

  const tasks = useToodlerStore((state) => state.tasks);
  const lists = useToodlerStore((state) => state.lists);
  const updateTask = useToodlerStore((state) => state.updateTask);

  const task = tasks.find((t) => t.id === taskId);

  const [isMoveOpen, setIsMoveOpen] = useState(false);
  const [listTarget, setListTarget] = useState(0);

  // Early exit in case task being deleted
  // Apparently needs to happen after all hooks are run (seems that toodlerstore is a hook, makes sense, starts with use)
  if (!task) return <Text>Task was not found</Text>;

  const list = lists.find((l) => l.id === task.listId);
  const validMoveLists = lists.filter((l) => l.boardId === list?.boardId);

  const moveItems = validMoveLists.map((l) => ({ id: l.id, label: l.name }));
  const isDescriptionMissing = !task.description.trim();
  const isListMissing = !list;

  return (
    <View>
      <Stack.Screen
        options={{
          title: task.name, // plain text, used t.d. for the back button on the next screen
          // headerTitle swaps the plain title for our own component, tap checkbox + name
          headerTitle: () => (
            <Pressable
              style={styles.headerTitle}
              onPress={() =>
                // same task, but isFinished flipped, same as on the list screen
                updateTask({ ...task, isFinished: !task.isFinished })
              }
              hitSlop={8}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: task.isFinished }}
              accessibilityLabel={`Mark ${task.name} as ${task.isFinished ? 'not finished' : 'finished'}`}
            >
              <Text style={styles.headerCheckbox}>
                {task.isFinished ? '✅' : '⬜'}
              </Text>
              <Text style={styles.headerName} numberOfLines={1}>
                {task.name}
              </Text>
            </Pressable>
          ),
          headerRight: () => (
            <ActionButton
              label="Move task"
              variant="edit"
              compact={true}
              onPress={() => {
                setIsMoveOpen(true);
                setListTarget(task.listId);
              }}
            />
          ),
        }}
      />
      {isMoveOpen && (
        <PickerModal
          visible={isMoveOpen}
          title="Move task"
          onCancel={() => setIsMoveOpen(false)}
          onConfirm={(id: number) => {
            updateTask({ ...task, listId: id });
            setIsMoveOpen(false);
          }}
          confirmLabel="Move task to selected list"
          items={moveItems}
          initialSelectedId={listTarget}
        />
      )}
      <Text>{isDescriptionMissing ? 'No description!' : task.description}</Text>
      <Text>
        {isListMissing
          ? 'Whoops, the list this task belongs to has been deleted'
          : 'Belongs to the list: ' + list.name}
      </Text>
    </View>
  );
}
