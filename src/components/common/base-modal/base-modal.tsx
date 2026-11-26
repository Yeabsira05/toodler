import { ReactNode } from 'react';
import { Modal, Pressable } from 'react-native';
import styles from './base-modal.styles';

export interface BaseModalProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode; // The what is in the modal window
  closeOnBackgroundPress?: boolean;
}

export function BaseModal({
  visible,
  onClose,
  children,
  closeOnBackgroundPress = false,
}: BaseModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        style={styles.modalBackdrop}
        onPress={() => {
          if (closeOnBackgroundPress) onClose();
        }}
      >
        <Pressable style={styles.modalContent}>{children}</Pressable>
      </Pressable>
    </Modal>
  );
}
