import { Button, Pressable, Text, Platform } from 'react-native';
import { editBlue } from '@/styles/colors';

// Describing what our comoponent expects
type EditButtonProps = {
  onPress: () => void;
};

export function EditButton({ onPress }: EditButtonProps) {
  if (Platform.OS !== 'ios') {
    return <Button title="Edit" color={editBlue} onPress={onPress} />;
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: editBlue,
        paddingHorizontal: 16,
        minHeight: 44,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Text style={{ color: 'white', fontWeight: 'bold' }}>Edit</Text>
    </Pressable>
  );
}
