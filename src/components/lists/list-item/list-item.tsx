import { DeleteButton } from '@/components/common/delete-button/delete-button';
import { EditButton } from '@/components/common/edit-button/edit-button';
import { getTextColor } from '@/styles/colors';
import type { List } from '@/types/list';
import { Pressable, Text, View } from 'react-native';
import styles from './styles';

type ListItemProps = {
  list: List;
  onPress: () => void; // tapping the list box opens the list
  onEdit: () => void;
  onDelete: () => void;
};

export function ListItem({ list, onPress, onEdit, onDelete }: ListItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, { backgroundColor: list.color }]}
    >
      <Text style={[styles.name, { color: getTextColor(list.color) }]}>
        {list.name}
      </Text>
      <View style={styles.actions}>
        <View style={styles.action}>
          <EditButton onPress={onEdit} />
        </View>
        <View style={styles.action}>
          <DeleteButton onPress={onDelete} />
        </View>
      </View>
    </Pressable>
  );
}
