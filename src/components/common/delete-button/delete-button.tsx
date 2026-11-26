import { Button, Platform, Pressable, Text } from 'react-native';
import { deleteRed } from '@/styles/colors';

type DeleteButtonProps = {
  onPress: () => void;
};

export function DeleteButton({ onPress }: DeleteButtonProps) {
  if (Platform.OS !== 'ios') {
    return <Button title="Delete" color={deleteRed} onPress={onPress} />;
  }
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: deleteRed,
        paddingHorizontal: 16,
        minHeight: 44,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Text style={{ color: 'white', fontWeight: 'bold' }}>Delete</Text>
    </Pressable>
  );
}
