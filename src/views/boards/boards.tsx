import { BoardList } from '@/components/boards/board-list/board-list';
import data from '@/data/data.json';
import { Board } from '@/types/board';
import { View } from 'react-native';
import styles from './styles';

// List of all boards

const boards: Board[] = data.boards;

export function Boards() {
  return (
    <View style={styles.container}>
      <BoardList boards={boards} />
    </View>
  );
}
