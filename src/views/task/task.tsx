import { ActionButton } from '@/components/common/action-button/action-button';
import { PickerModal } from '@/components/common/picker-modal/picker-modal';
import { useToodlerStore } from '@/stores/use-toodler-store';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { TaskCheckbox } from '@/components/tasks/task-checkbox/task-checkbox';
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
          headerTitle: () => (
            <View style={styles.headerTitle}>
              <TaskCheckbox
                checked={task.isFinished}
                taskName={task.name}
                onToggle={() =>
                  updateTask({ ...task, isFinished: !task.isFinished })
                }
              />
              <Text numberOfLines={1} style={styles.headerText}>
                {task.name}
              </Text>
            </View>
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
