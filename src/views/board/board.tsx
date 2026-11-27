import { ActionButton } from '@/components/common/action-button/action-button';
import { BaseModal } from '@/components/common/base-modal/base-modal';
import { ConfirmModal } from '@/components/common/confirm-modal/confirm-modal';
import { EmptyMessage } from '@/components/common/empty-message/empty-message';
import { PickerModal } from '@/components/common/picker-modal/picker-modal';
import { ListForm } from '@/components/lists/list-form/list-form';
import { ListItem } from '@/components/lists/list-item/list-item';
import { useToodlerStore } from '@/stores/use-toodler-store';
import type { List } from '@/types/list';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import styles from './board.styles';

export function Board() {
  const { id } = useLocalSearchParams<{ id: string }>(); // gets id from URL
  const boardId = Number(id); // '1' as text -> 1 as nr
  const router = useRouter(); // lets us go to another screen, like a list

  const boards = useToodlerStore((state) => state.boards);
  const allLists = useToodlerStore((state) => state.lists);

  // finds board and lists that match given id, find = first, filter = every
  const board = boards.find((b) => b.id === boardId);
  const lists = allLists.filter((l) => l.boardId === boardId);

  // Board rembers whether pop is open
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingList, setEditingList] = useState<List | null>(null);
  const [listToDelete, setListToDelete] = useState<List | null>(null);
  const [listToMove, setListToMove] = useState<List | null>(null);
  const [boardTarget, setBoardTarget] = useState(0);

  const addList = useToodlerStore((state) => state.addList);
  const updateList = useToodlerStore((state) => state.updateList);
  const deleteList = useToodlerStore((state) => state.deleteList);

  if (!board) {
    // id not valid, or some other reason that there's no board
    return <Text>Board not found</Text>;
  }

  // FlatList scrolls through the lists and draws each one with renderItem,
  // whoosh. The pop-ups (the modals) sit outside it, they aren't part of the list
  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: board.name,
          headerRight: () => (
            <ActionButton
              label="Create list"
              compact={true}
              variant="create"
              onPress={() => {
                setEditingList(null);
                setIsFormOpen(true);
              }}
            />
          ),
        }}
      />
      <FlatList
        data={lists}
        keyExtractor={(list) => String(list.id)}
        renderItem={({ item: list }) => (
          <ListItem
            list={list}
            onPress={() =>
              // open this list's tasks, at /lists/<id>
              router.push({ pathname: '/lists/[id]', params: { id: list.id } })
            }
            onMove={() => setListToMove(list)}
            onEdit={() => {
              setEditingList(list);
              setIsFormOpen(true);
            }}
            onDelete={() => setListToDelete(list)}
          />
        )}
        ListEmptyComponent={
          <EmptyMessage message="No lists yet. Create your first list!" />
        }
      />
      <BaseModal visible={isFormOpen} onClose={() => setIsFormOpen(false)}>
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
      </BaseModal>
      <ConfirmModal
        title="Delete lists?"
        message={`Are you sure you want to delete "${listToDelete?.name}" and all its tasks?`}
        visible={listToDelete !== null}
        onCancel={() => setListToDelete(null)}
        onConfirm={() => {
          if (listToDelete) {
            deleteList(listToDelete.id);
            setListToDelete(null);
          }
        }}
      />
      {listToMove && (
        <PickerModal
          visible={listToMove !== null}
          title="Move list"
          onCancel={() => setListToMove(null)} // Probably set board id too
          onConfirm={(id: number) => {
            updateList({ ...listToMove, boardId: id });
            setListToMove(null);
          }} // Move the list to another board
          confirmLabel="Move list selected board"
          items={boards.map((b) => ({ id: b.id, label: b.name }))}
          initialSelectedId={boardId}
        />
      )}
    </View>
  );
}
