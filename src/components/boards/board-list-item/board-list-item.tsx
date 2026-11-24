import { Board } from '@/types/board';
import { Image, Text, View } from 'react-native';
import styles from './styles';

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
