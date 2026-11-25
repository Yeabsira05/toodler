import { Text, View } from 'react-native';
import type { List } from '@/types/list';
import { EditButton } from '@/components/common/edit-button/edit-button';
import { DeleteButton } from '@/components/common/delete-button/delete-button';
import styles from './styles';

type ListItemProps = {
  list: List;
  onEdit: () => void;
  onDelete: () => void;
};

export function ListItem({ list, onEdit, onDelete }: ListItemProps) {
  return (
    <View style={[styles.container, { backgroundColor: list.color }]}>
      <Text style={styles.name}>{list.name}</Text>
      <EditButton onPress={onEdit} />
      <DeleteButton onPress={onDelete} />
    </View>
  );
}
