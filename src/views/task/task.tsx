import { ActionButton } from '@/components/common/action-button/action-button';
import { BaseModal } from '@/components/common/base-modal/base-modal';
import { useToodlerStore } from '@/stores/use-toodler-store';
import { Picker } from '@react-native-picker/picker';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

export function TaskView() {
  // TODO, should we handle having an orphan task?
  // Currently if list the task belongs to is missing the task cannot be moved
  // Leaving it as an orphan
  // Since the board the task belongs to is stored in the list we cannot find the correct board either
  // To test, task.listId = negativenumber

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

  const isDescriptionMissing = !task.description.trim();
  const isListMissing = !list;

  return (
    <View>
      <Stack.Screen
        options={{
          title: (task.isFinished ? '✅' : '⬜') + ' ' + task.name,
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
      <BaseModal
        visible={isMoveOpen}
        onClose={() => setIsMoveOpen(false)}
        closeOnBackgroundPress={true}
      >
        <Picker selectedValue={listTarget} onValueChange={setListTarget}>
          {validMoveLists.map((item) => (
            <Picker.Item key={item.id} value={item.id} label={item.name} />
          ))}
        </Picker>
        <ActionButton
          label="Move task to selected list"
          variant="edit"
          onPress={() => {
            updateTask({ ...task, listId: listTarget });
            setIsMoveOpen(false);
          }}
        />
        <ActionButton label="Cancel" onPress={() => setIsMoveOpen(false)} />
      </BaseModal>
      <Text>{isDescriptionMissing ? 'No description!' : task.description}</Text>
      <Text>
        {isListMissing
          ? 'Whoops, the list this task belongs to has been deleted'
          : 'Belongs to the list: ' + list.name}
      </Text>
    </View>
  );
}
