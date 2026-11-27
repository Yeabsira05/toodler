import { ActionButton } from '@/components/common/action-button/action-button';
import { getTextColor } from '@/styles/colors';
import type { List } from '@/types/list';
import { Text, View } from 'react-native';
import styles from './list-item.styles';

type ListItemProps = {
  list: List;
  onEdit: () => void;
  onDelete: () => void;
};

export function ListItem({ list, onEdit, onDelete }: ListItemProps) {
  return (
    <View style={[styles.container, { backgroundColor: list.color }]}>
      <Text style={[styles.name, { color: getTextColor(list.color) }]}>
        {list.name}
      </Text>
      <View style={styles.actions}>
        <View style={styles.action}>
          <ActionButton variant="edit" onPress={onEdit} />
        </View>
        <View style={styles.action}>
          <ActionButton variant="delete" onPress={onDelete} />
        </View>
      </View>
    </View>
  );
}
