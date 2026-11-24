import { BoardList } from '@/components/boards/board-list/board-list';
import data from '@/data/data.json';
import { Board } from '@/types/board';
import { useRouter } from 'expo-router';
import { View } from 'react-native';
import styles from './styles';

// List of all boards

const boards: Board[] = data.boards;

export function Boards() {
  const router = useRouter();
  const handlePress = (id: number) => {
    router.push(`/boards/${id}`);
  };
  return (
    <View style={styles.container}>
      <BoardList boards={boards} onPressItem={handlePress} />
    </View>
  );
}
