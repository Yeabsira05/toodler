import { Button } from 'react-native';

type DeleteButtonProps = {
  onPress: () => void;
};

export function DeleteButton({ onPress }: DeleteButtonProps) {
  return <Button title="Delete" color="red" onPress={onPress} />;
}
