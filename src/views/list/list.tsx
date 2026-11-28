import { ActionButton } from '@/components/common/action-button/action-button';
import { BaseModal } from '@/components/common/base-modal/base-modal';
import { ConfirmModal } from '@/components/common/confirm-modal/confirm-modal';
import { EmptyMessage } from '@/components/common/empty-message/empty-message';
import { TaskForm } from '@/components/tasks/task-form/task-form';
import { TaskItem } from '@/components/tasks/task-item/task-item';
import { useToodlerStore } from '@/stores/use-toodler-store';
import { getTextColor } from '@/styles/colors';
import type { Task } from '@/types/task';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import styles from './list.styles';

// One list, showing all of its tasks. Opened by tapping a list on a board.

export function ListScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // gets id from URL
  const listId = Number(id); // '1' as text -> 1 as nr

  const allLists = useToodlerStore((state) => state.lists);
  const allTasks = useToodlerStore((state) => state.tasks);

  // same idea as the board screen: find = the one list, filter = its tasks
  const list = allLists.find((l) => l.id === listId);
  const tasks = allTasks.filter((t) => t.listId === listId);

  // Remember which popup is open and which task is selected.
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [taskFilter, setTaskFilter] = useState<
    'all' | 'unfinished' | 'finished'
  >('all');
  const addTask = useToodlerStore((state) => state.addTask);
  const updateTask = useToodlerStore((state) => state.updateTask);
  const deleteTask = useToodlerStore((state) => state.deleteTask);
  const filteredTasks = tasks.filter((task) => {
    if (taskFilter === 'finished') return task.isFinished;
    if (taskFilter === 'unfinished') return !task.isFinished;
    return true;
  });

  if (!list) {
    // id not valid, or the list was deleted
    return <Text>List not found</Text>;
  }

  // black or white text, whichever is readable on this list's colour
  const textColor = getTextColor(list.color);

  // the whole screen is the list's colour, and FlatList draws each task
  return (
    <>
      <Stack.Screen
        options={{
          title: list.name,
          headerRight: () => (
            <ActionButton
              variant="create"
              label="Create task"
              compact
              onPress={() => {
                setEditingTask(null);
                setIsFormOpen(true);
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        options={{
          title: list.name,
          headerRight: () => (
            <ActionButton
              variant="create"
              label="Create task"
              compact
              onPress={() => {
                setEditingTask(null);
                setIsFormOpen(true);
              }}
            />
          ),
        }}
      />
      <FlatList
        style={[styles.container, { backgroundColor: list.color }]}
        contentContainerStyle={styles.content}
        data={filteredTasks}
        keyExtractor={(task) => String(task.id)}
        renderItem={({ item: task }) => (
          <TaskItem
            onPress={() =>
              router.push({ pathname: '/tasks/[id]', params: { id: task.id } })
            }
            task={task}
            textColor={textColor}
            onToggle={() =>
              // same task, but isFinished flipped: true -> false, false -> true
              updateTask({ ...task, isFinished: !task.isFinished })
            }
            onEdit={() => {
              setEditingTask(task);
              setIsFormOpen(true);
            }}
            onDelete={() => setTaskToDelete(task)}
          />
        )}
        ListEmptyComponent={
          <EmptyMessage
            message={
              tasks.length === 0
                ? 'No tasks in this list yet!'
                : `No ${taskFilter} tasks in this list.`
            }
          />
        }
        ListHeaderComponent={
          <View style={styles.filters}>
            <ActionButton
              compact
              label={taskFilter === 'all' ? '✓ All' : 'All'}
              onPress={() => setTaskFilter('all')}
            />
            <ActionButton
              compact
              label={
                taskFilter === 'unfinished' ? '✓ Unfinished' : 'Unfinished'
              }
              onPress={() => setTaskFilter('unfinished')}
            />
            <ActionButton
              compact
              label={taskFilter === 'finished' ? '✓ Finished' : 'Finished'}
              onPress={() => setTaskFilter('finished')}
            />
          </View>
        }
      />

      <BaseModal visible={isFormOpen} onClose={() => setIsFormOpen(false)}>
        {isFormOpen && (
          <TaskForm
            initialValues={editingTask ?? undefined}
            onSave={(values) => {
              if (editingTask) {
                updateTask({ ...editingTask, ...values });
              } else {
                addTask({
                  ...values,
                  listId,
                  isFinished: false,
                });
              }

              setIsFormOpen(false);
            }}
            onCancel={() => setIsFormOpen(false)}
          />
        )}
      </BaseModal>
      <ConfirmModal
        title="Delete task?"
        message={`Are you sure you want to delete "${taskToDelete?.name}"?`}
        visible={taskToDelete !== null}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={() => {
          if (taskToDelete) {
            deleteTask(taskToDelete.id);
            setTaskToDelete(null);
          }
        }}
      />
    </>
  );
}
