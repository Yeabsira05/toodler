import { ActionButton } from '@/components/common/action-button/action-button';
import { Board } from '@/types/board';
import { Image, Pressable, Text, View } from 'react-native';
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
    <View style={styles.container}>
      <Pressable style={styles.details} onPress={() => onPress(board.id)}>
        <Image source={{ uri: board.thumbnailPhoto }} style={styles.image} />
        <Text style={styles.name}>{board.name}</Text>
      </Pressable>

      <View style={styles.actions}>
        <ActionButton variant="edit" onPress={() => onEdit(board.id)} />
        <ActionButton variant="delete" onPress={() => onDelete(board.id)} />
      </View>
    </View>
  );
}
