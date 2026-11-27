import { BaseModal } from '@/components/common/base-modal/base-modal';
import { Text, View } from 'react-native';
import { ActionButton } from '../action-button/action-button';
import styles from './confirm-modal.styles';

interface ConfirmModalProps {
  visible: boolean;
  message?: string;
  onConfirm: () => void;
  onCancel: () => void;
  title?: string;
  confirmLabel?: string;
}

export function ConfirmModal({
  visible,
  message,
  onConfirm,
  onCancel,
  title = 'Are you sure?',
  confirmLabel = 'Delete',
}: ConfirmModalProps) {
  return (
    <BaseModal
      visible={visible}
      onClose={onCancel}
      closeOnBackgroundPress={true}
    >
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      <View style={styles.buttonContainer}>
        <ActionButton
          variant="default"
          label="Cancel"
          onPress={onCancel}
          compact={true}
        />
        <ActionButton
          variant="delete"
          label={confirmLabel}
          onPress={onConfirm}
          compact={true}
        />
      </View>
    </BaseModal>
  );
}
