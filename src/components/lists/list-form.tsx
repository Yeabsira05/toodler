import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { styles } from './styles';
import { Picker } from '@react-native-picker/picker';

type ListFormValues = {
  name: string;
  color: string;
};

type ListFormProps = {
  initialValues?: ListFormValues;
  onSave: (values: ListFormValues) => void;
  onCancel: () => void;
};

export function ListForm({
  initialValues = { name: '', color: '#ffffff' },
  onSave,
  onCancel,
}: ListFormProps) {
  // Rember waht the user types and selects
  const [name, setName] = useState('');
  const [color, setColor] = useState('#ffffff');
  const [nameError, setNameError] = useState('');

  function handleSave() {
    if (name.trim() === '') {
      setNameError('Please enter a list name');
      return;
    }

    setNameError('');

    // Send the valid values to the parent compoent
    onSave({ name: name.trim(), color });
  }

  // Describes what component displays
  return (
    <View style={[styles.preview, { backgroundColor: color }]}>
      <Text>List name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Enter a list name"
        accessibilityLabel="List name"
      />
      <Text>{nameError}</Text>
      <Text>List Color</Text>
      <Picker selectedValue={color} onValueChange={setColor}>
        <Picker.Item label="White" value="#ffffff" />
        <Picker.Item label="Green" value="00ff00" />
        <Picker.Item label="Blue" value="#0000ff" />
      </Picker>
      <Button title="Save" onPress={handleSave} />
      <Button title="Cancel" onPress={onCancel} />
    </View>
  );
}
