import { Board } from '@/types/board';
import { FlatList } from 'react-native';
import { BoardListItem } from '../board-list-item/board-list-item';

interface BoardListProps {
  boards: Board[];
}

export function BoardList({ boards }: BoardListProps) {
  return (
    <FlatList
      data={boards}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <BoardListItem board={item} />}
    />
  );
}
