import { DeleteButton } from '@/components/common/delete-button/delete-button';
import { EditButton } from '@/components/common/edit-button/edit-button';
import { Board } from '@/types/board';
import { Image, Pressable, Text } from 'react-native';
import styles from './styles';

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
      <EditButton onPress={() => onEdit(board.id)} />
      <DeleteButton onPress={() => onDelete(board.id)} />
    </Pressable>
  );
}
