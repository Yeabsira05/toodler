import { BoardForm } from '@/components/boards/board-form/board-form';
import { BoardList } from '@/components/boards/board-list/board-list';
import { ActionButton } from '@/components/common/action-button/action-button';
import { BaseModal } from '@/components/common/base-modal/base-modal';
import { ConfirmModal } from '@/components/common/confirm-modal/confirm-modal';
import { useToodlerStore } from '@/stores/use-toodler-store';
import { Board } from '@/types/board';
import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import styles from './boards.styles';

// List of all boards

export function Boards() {
  const router = useRouter();

  const boards: Board[] = useToodlerStore((state) => state.boards);
  const addBoard = useToodlerStore((state) => state.addBoard);
  const updateBoard = useToodlerStore((state) => state.updateBoard);
  const deleteBoard = useToodlerStore((state) => state.deleteBoard);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBoard, setEditingBoard] = useState<Board | null>(null);
  const [boardToDelete, setBoardToDelete] = useState<Board | null>(null);

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingBoard(null);
  };

  const handlePress = (id: number) => {
    router.push(`/boards/${id}`);
  };

  const handleEdit = (id: number) => {
    const boardToEdit = boards.find((board) => board.id === id);
    if (boardToEdit === undefined) return;
    setEditingBoard(boardToEdit);
    setIsFormOpen(true);
  };

  const handleDelete = (id: number) => {
    const boardToDelete = boards.find((board) => board.id === id);
    if (boardToDelete === undefined) return;
    setBoardToDelete(boardToDelete);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <ActionButton
              label="Create Board"
              variant="create"
              compact={true}
              onPress={() => {
                setIsFormOpen(true);
                setEditingBoard(null);
              }}
            />
          ),
        }}
      />
      <BaseModal visible={isFormOpen} onClose={() => closeForm()}>
        {isFormOpen && (
          <BoardForm
            initialValues={editingBoard ?? undefined}
            submitLabel={editingBoard === null ? 'Create' : 'Save'}
            onSave={(values) => {
              if (editingBoard === null) addBoard(values);
              else updateBoard({ ...values, id: editingBoard.id });
              closeForm();
            }}
            onCancel={closeForm}
          />
        )}
      </BaseModal>
      <ConfirmModal
        title="Delete Board?"
        message={`Are you sure you want to delete the board ${boardToDelete?.name} and all its lists and tasks?`}
        visible={boardToDelete !== null}
        onCancel={() => setBoardToDelete(null)}
        onConfirm={() => {
          if (boardToDelete !== null) {
            deleteBoard(boardToDelete.id);
            setBoardToDelete(null);
          }
        }}
      />

      <BoardList
        boards={boards}
        onPressItem={handlePress}
        onEditItem={handleEdit}
        onDeleteItem={handleDelete}
      />
    </View>
  );
}
