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
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handlePress = (id: number) => {
    router.push(`/boards/${id}`);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <HeaderButton
              label="Create"
              variant="create"
              onPress={() => setIsFormOpen(true)}
            />
          ),
        }}
      />
      <FormModal visible={isFormOpen} onClose={() => setIsFormOpen(false)}>
        {isFormOpen && (
          <BoardForm
            submitLabel="Create"
            onSave={(values) => {
              addBoard(values);
              setIsFormOpen(false);
            }}
            onCancel={() => setIsFormOpen(false)}
          />
        )}
      </FormModal>

      <BoardList boards={boards} onPressItem={handlePress} />
    </View>
  );
}
