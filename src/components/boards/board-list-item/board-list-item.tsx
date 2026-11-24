import { Board } from '@/types/board';
import { Image, StyleSheet, Text, View } from 'react-native';

interface BoardListItemProps {
  board: Board;
}

export function BoardListItem({ board }: BoardListItemProps) {
  return (
    <View>
      <Image source={{ uri: board.thumbnailPhoto }} style={styles.image} />
      <Text>{board.name}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 100,
  },
});
