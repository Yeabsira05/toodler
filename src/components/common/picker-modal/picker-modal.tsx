import { ActionButton } from '@/components/common/action-button/action-button';
import { BaseModal } from '@/components/common/base-modal/base-modal';
import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';
import { Text } from 'react-native';
import styles from './picker-modal.styles';

interface PickerModalProps {
  visible: boolean;
  title: string;
  onCancel: () => void;
  onConfirm: (id: number) => void;
  confirmLabel?: string;
  items: { id: number; label: string }[];
  initialSelectedId: number;
}

export function PickerModal({
  visible,
  title,
  onCancel,
  onConfirm,
  confirmLabel = 'Move',
  items,
  initialSelectedId,
}: PickerModalProps) {
  const [selectedId, setSelectedId] = useState(initialSelectedId);
  return (
    <BaseModal
      visible={visible}
      onClose={onCancel}
      closeOnBackgroundPress={true}
    >
      <Text style={styles.title}>{title}</Text>
      <Picker selectedValue={selectedId} onValueChange={setSelectedId}>
        {items.map((item) => (
          <Picker.Item key={item.id} value={item.id} label={item.label} />
        ))}
      </Picker>
      <ActionButton
        label={confirmLabel}
        variant="edit"
        onPress={() => onConfirm(selectedId)}
      />
      <ActionButton label="Cancel" onPress={onCancel} />
    </BaseModal>
  );
}
