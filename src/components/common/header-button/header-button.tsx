import { createGreen, deleteRed, editBlue } from '@/styles/colors';
import { Button } from 'react-native';

type headerbuttonVariant = 'default' | 'create' | 'delete';

interface HeaderButtonProps {
  label: string;
  onPress: () => void;
  variant?: headerbuttonVariant; // We only practically use create, maybe remove?
  //disabled? : boolean // unsure if we want to implement this, TODO remove after discussion
}

const getColor = (variant: headerbuttonVariant) => {
  if (variant === 'create') return createGreen;
  if (variant === 'delete') return deleteRed;
  return editBlue;
};

export function HeaderButton({
  label,
  variant = 'default',
  onPress,
}: HeaderButtonProps) {
  return <Button title={label} onPress={onPress} color={getColor(variant)} />;
}
