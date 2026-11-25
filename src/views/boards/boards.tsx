import { BoardForm } from '@/components/boards/board-form/board-form';
import { BoardList } from '@/components/boards/board-list/board-list';
import { FormModal } from '@/components/common/form-modal/form-modal';
import { HeaderButton } from '@/components/common/header-button/header-button';
import { useToodlerStore } from '@/stores/use-toodler-store';
import { Board } from '@/types/board';
import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import styles from './styles';

// List of all boards

export function Boards() {
  const router = useRouter();

  const boards: Board[] = useToodlerStore((state) => state.boards);
  const addBoard = useToodlerStore((state) => state.addBoard);
  const updateBoard = useToodlerStore((state) => state.updateBoard);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBoard, setEditingBoard] = useState<Board | null>(null);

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

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <HeaderButton
              label="Create"
              variant="create"
              onPress={() => {
                setIsFormOpen(true);
                setEditingBoard(null);
              }}
            />
          ),
        }}
      />
      <FormModal visible={isFormOpen} onClose={() => closeForm()}>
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
      </FormModal>

      <BoardList
        boards={boards}
        onPressItem={handlePress}
        onEditItem={handleEdit}
      />
    </View>
  );
}
