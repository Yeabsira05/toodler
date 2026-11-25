import { useToodlerStore } from '@/stores/use-toodler-store';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Button, Modal, ScrollView, Text, View } from 'react-native';
import styles from './style';
import { useState } from 'react';
import { ListForm } from '@/components/lists/list-form';
import type { List } from '@/types/list';
import { EditButton } from '@/components/common/edit-button/edit-button';
import { DeleteButton } from '@/components/common/delete-button/delete-button';
import { EmptyMessage } from '@/components/common/empty-message/empty-message';

export function Board() {
  const { id } = useLocalSearchParams<{ id: string }>(); // gets id from URL
  const boardId = Number(id); // '1' as text -> 1 as nr

  const boards = useToodlerStore((state) => state.boards);
  const allLists = useToodlerStore((state) => state.lists);
  const allTasks = useToodlerStore((state) => state.tasks);

  // finds board and lists that match given id, find = first, filter = every
  const board = boards.find((b) => b.id === boardId);
  const lists = allLists.filter((l) => l.boardId === boardId);

  // Board rembers whether pop is open
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingList, setEditingList] = useState<List | null>(null);
  const [listToDelete, setListToDelete] = useState<List | null>(null);
  const addList = useToodlerStore((state) => state.addList);
  const updateList = useToodlerStore((state) => state.updateList);
  const deleteList = useToodlerStore((state) => state.deleteList);

  if (!board) {
    // id not valid, or some other reason that there's no board
    return <Text>Board not found</Text>;
  }

  // we use ScrollView to scroll through lists, whoosh
  // map makes the lists in the data into little boxes on the screen
  return (
    <ScrollView style={styles.container}>
      <Stack.Screen
        options={{
          title: board.name,
          headerRight: () => (
            <Button
              title="Create list"
              color="green"
              onPress={() => {
                setEditingList(null);
                setIsFormOpen(true);
              }}
            />
          ),
        }}
      />
      {lists.length === 0 && (
        <EmptyMessage message="No lists yet. Create your first list!" />
      )}
      {lists.map((list) => (
        <View
          key={list.id}
          style={[styles.list, { backgroundColor: list.color }]}
        >
          <Text style={styles.listName}>{list.name}</Text>
          <EditButton
            onPress={() => {
              setEditingList(list);
              setIsFormOpen(true);
            }}
          />
          <DeleteButton onPress={() => setListToDelete(list)} />
        </View>
      ))}
      <Modal
        visible={isFormOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsFormOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            {isFormOpen && (
              <ListForm
                initialValues={editingList ?? undefined}
                onSave={(values) => {
                  if (editingList) {
                    updateList({ ...editingList, ...values });
                  } else {
                    addList({ ...values, boardId });
                  }
                  setIsFormOpen(false);
                }}
                onCancel={() => setIsFormOpen(false)}
              />
            )}
          </View>
        </View>
      </Modal>
      <Modal
        visible={listToDelete !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setListToDelete(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text>Delete list?</Text>

            <Text>
              Are you sure you want to delete "{listToDelete?.name}" and all its
              tasks?
            </Text>
            <DeleteButton
              onPress={() => {
                if (listToDelete) {
                  deleteList(listToDelete.id);
                  setListToDelete(null);
                }
              }}
            />
            <Button title="Cancel" onPress={() => setListToDelete(null)} />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
