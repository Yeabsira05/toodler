import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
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
    <View style={styles.container}>
      <Text style={styles.label}>List name</Text>
      <TextInput
        value={name}
        onChangeText={(text) => {
          setName(text);

          if (text.trim() !== '') {
            setNameError('');
          }
        }}
        placeholder="Enter a list name"
        placeholderTextColor="#666"
        accessibilityLabel="List name"
        style={[styles.input, nameError !== '' && styles.inputError]}
      />
      {nameError !== '' && (
        <Text accessibilityRole="alert" style={styles.error}>
          {nameError}
        </Text>
      )}
      <Text style={styles.label}>List Color</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={color}
          onValueChange={setColor}
          accessibilityLabel="List color"
          style={styles.picker}
          itemStyle={styles.pickerItem}
        >
          <Picker.Item label="White" value="white" />
          <Picker.Item label="Green" value="green" />
          <Picker.Item label="Blue" value="blue" />
          <Picker.Item label="Yellow" value="yellow" />
          <Picker.Item label="Pink" value="pink" />
          <Picker.Item label="Purple" value="purple" />
          <Picker.Item label="Orange" value="orange" />
        </Picker>
      </View>
      <View style={[styles.colorPreview, { backgroundColor: color }]} />
      <View style={styles.buttons}>
        <Pressable
          accessibilityRole="button"
          style={styles.button}
          onPress={onCancel}
        >
          <Text style={styles.buttonText}>Cancel</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          style={[styles.button, styles.submitButton]}
          onPress={handleSave}
        >
          <Text style={styles.submitText}>Save</Text>
        </Pressable>
      </View>
    </View>
  );
}
