import { BoardListItem } from '@/components/boards/board-list-item';
import data from '@/data/data.json';
import { Board } from '@/types/board';
import { FlatList, Text, View } from 'react-native';
import styles from './style';

// List of all boards

const boards: Board[] = data.boards;

export function Boards() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={styles.paragraph}>
        Here is where boards will belong! They will be displayed with name and
        photo, or something else, who knows what!
      </Text>
      <FlatList
        data={boards}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <BoardListItem board={item} />}
      />
    </View>
  );
}
