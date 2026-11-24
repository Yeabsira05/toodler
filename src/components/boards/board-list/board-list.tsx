import { EmptyMessage } from '@/components/common/empty-message/empty-message';
import { Board } from '@/types/board';
import { FlatList } from 'react-native';
import { BoardListItem } from '../board-list-item/board-list-item';
import styles from './styles';

interface BoardListProps {
  boards: Board[];
}

export function BoardList({ boards }: BoardListProps) {
  boards = [];
  return (
    <FlatList
      data={boards}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <BoardListItem board={item} />}
      ListEmptyComponent={
        <EmptyMessage message="Whoops, looks like there are no boards!" />
      }
      contentContainerStyle={styles.content}
    />
  );
}
