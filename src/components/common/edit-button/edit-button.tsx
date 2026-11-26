import { editBlue } from '@/styles/colors';
import { Button } from 'react-native';

// Describing what our comoponent expects
type EditButtonProps = {
  onPress: () => void;
};

export function EditButton({ onPress }: EditButtonProps) {
  return <Button title="Edit" color={editBlue} onPress={onPress} />;
}
