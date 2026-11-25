import { EmptyMessage } from '@/components/common/empty-message/empty-message';
import { Board } from '@/types/board';
import { FlatList } from 'react-native';
import { BoardListItem } from '../board-list-item/board-list-item';
import styles from './styles';

interface BoardListProps {
  boards: Board[];
  onPressItem: (id: number) => void;
  onEditItem: (id: number) => void;
}

export function BoardList({ boards, onPressItem, onEditItem }: BoardListProps) {
  return (
    <FlatList
      data={boards}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <BoardListItem board={item} onPress={onPressItem} onEdit={onEditItem} />
      )}
      ListEmptyComponent={
        <EmptyMessage message="Whoops, looks like there are no boards!" />
      }
      contentContainerStyle={styles.content}
    />
  );
}
