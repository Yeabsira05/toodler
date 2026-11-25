import { Button } from 'react-native';

// Describing what our comoponent expects
type EditButtonProps = {
  onPress: () => void;
};

export function EditButton({ onPress }: EditButtonProps) {
  return <Button title="Edit" color="blue" onPress={onPress} />;
}
