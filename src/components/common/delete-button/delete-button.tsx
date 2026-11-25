import { deleteRed } from '@/styles/colors';
import { Button } from 'react-native';
import { deleteRed } from '@/styles/colors';

type DeleteButtonProps = {
  onPress: () => void;
};

export function DeleteButton({ onPress }: DeleteButtonProps) {
  return <Button title="Delete" color={deleteRed} onPress={onPress} />;
}
