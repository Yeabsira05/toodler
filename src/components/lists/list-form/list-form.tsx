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
  initialValues = { name: '', color: 'white' },
  onSave,
  onCancel,
}: ListFormProps) {
  // Rember waht the user types and selects
  const [name, setName] = useState(initialValues.name);
  const [color, setColor] = useState(initialValues.color);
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
        onChangeText={(text) => {
          setName(text);

          if (text.trim() !== '') {
            setNameError('');
          }
        }}
        placeholder="Enter a list name"
        accessibilityLabel="List name"
        style={[styles.input, nameError !== '' && styles.inputError]}
      />
      {nameError !== '' && (
        <Text accessibilityRole="alert" style={styles.error}>
          {nameError}
        </Text>
      )}
      <Text>List Color</Text>
      <Picker selectedValue={color} onValueChange={setColor}>
        <Picker.Item label="White" value="white" />
        <Picker.Item label="Green" value="green" />
        <Picker.Item label="Blue" value="blue" />
        <Picker.Item label="Yellow" value="yellow" />
        <Picker.Item label="Pink" value="pink" />
        <Picker.Item label="Purple" value="purple" />
        <Picker.Item label="Orange" value="orange" />
      </Picker>
      <Button title="Save" onPress={handleSave} />
      <Button title="Cancel" onPress={onCancel} />
    </View>
  );
}
