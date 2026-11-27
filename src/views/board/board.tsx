import { DeleteButton } from '@/components/common/delete-button/delete-button';
import { EmptyMessage } from '@/components/common/empty-message/empty-message';
import { FormModal } from '@/components/common/form-modal/form-modal';
import { HeaderButton } from '@/components/common/header-button/header-button';
import { ListForm } from '@/components/lists/list-form/list-form';
import { ListItem } from '@/components/lists/list-item/list-item';
import { useToodlerStore } from '@/stores/use-toodler-store';
import type { List } from '@/types/list';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, FlatList, Text, View } from 'react-native';
import styles from './style';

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
  const addList = useToodlerStore((state) => state.addList);
  const updateList = useToodlerStore((state) => state.updateList);
  const deleteList = useToodlerStore((state) => state.deleteList);

  if (!board) {
    // id not valid, or some other reason that there's no board
    return <Text>Board not found</Text>;
  }

  // FlatList scrolls through the lists and draws each one with renderItem,
  // whoosh. The pop-ups (FormModal) sit outside it, they aren't part of the list
  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: board.name,
          headerRight: () => (
            <HeaderButton
              label="Create list"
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
      <FormModal visible={isFormOpen} onClose={() => setIsFormOpen(false)}>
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
      </FormModal>
      <FormModal
        visible={listToDelete !== null}
        onClose={() => setListToDelete(null)}
      >
        <Text>Delete list?</Text>

        <Text>
          {`Are you sure you want to delete "${listToDelete?.name}" and all its tasks?`}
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
      </FormModal>
    </View>
  );
}
