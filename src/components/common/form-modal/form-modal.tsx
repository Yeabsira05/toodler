import { ReactNode } from 'react';
import { Modal, View } from 'react-native';
import styles from './styles';

interface FormModalProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode; // The form render itself
}

export function FormModal({ visible, onClose, children }: FormModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalBackdrop}>
        <View style={styles.modalContent}>{children}</View>
      </View>
    </Modal>
  );
}
