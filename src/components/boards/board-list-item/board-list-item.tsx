import { EditButton } from '@/components/common/edit-button/edit-button';
import { Board } from '@/types/board';
import { Image, Pressable, Text } from 'react-native';
import styles from './styles';

interface BoardListItemProps {
  board: Board;
  onPress: (id: number) => void;
  onEdit: (id: number) => void;
}

export function BoardListItem({ board, onPress, onEdit }: BoardListItemProps) {
  return (
    <Pressable onPress={() => onPress(board.id)}>
      <Image source={{ uri: board.thumbnailPhoto }} style={styles.image} />
      {/* TODO setup nice styling, wrap text for long names etc for boardname*/}
      <Text>{board.name}</Text>
      {/* TODO use the common component*/}
      <EditButton onPress={() => onEdit(board.id)} />
    </Pressable>
  );
}
