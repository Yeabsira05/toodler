import { Board } from '@/types/board';
import { Image, Pressable, Text } from 'react-native';
import styles from './styles';

interface BoardListItemProps {
  board: Board;
  onPress: (id: number) => void;
}

export function BoardListItem({ board, onPress }: BoardListItemProps) {
  return (
    <Pressable onPress={() => onPress(board.id)}>
      <Image source={{ uri: board.thumbnailPhoto }} style={styles.image} />
      <Text>{board.name}</Text>
    </Pressable>
  );
}
