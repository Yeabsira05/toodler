import { ActionButton } from '@/components/common/action-button/action-button';
import { Board } from '@/types/board';
import { Image, Pressable, Text } from 'react-native';
import styles from './board-list-item.styles';

interface BoardListItemProps {
  board: Board;
  onPress: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function BoardListItem({
  board,
  onPress,
  onEdit,
  onDelete,
}: BoardListItemProps) {
  return (
    <Pressable onPress={() => onPress(board.id)}>
      <Image source={{ uri: board.thumbnailPhoto }} style={styles.image} />
      {/* TODO setup nice styling, wrap text for long names etc for boardname*/}
      <Text>{board.name}</Text>
      <ActionButton variant="edit" onPress={() => onEdit(board.id)} />
      <ActionButton variant="delete" onPress={() => onDelete(board.id)} />
    </Pressable>
  );
}
