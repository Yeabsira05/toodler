import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import styles from './task-form.styles';
import { ActionButton } from '@/components/common/action-button/action-button';

type TaskFormValues = {
  name: string;
  description: string;
};
type TaskFormProps = {
  initialValues?: TaskFormValues;
  onSave: (values: TaskFormValues) => void;
  onCancel: () => void;
};

export function TaskForm({
  initialValues = { name: '', description: '' },
  onSave,
  onCancel,
}: TaskFormProps) {
  const [name, setName] = useState(initialValues.name);
  const [description, setDescription] = useState(initialValues.description);
  const [nameError, setNameError] = useState('');

  function handleSave() {
    if (name.trim() === '') {
      setNameError('Please enter a task name');
      return;
    }

    setNameError('');

    // Send the valid values to the parent screen.
    onSave({
      name: name.trim(),
      description: description.trim(),
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Task name</Text>
      <TextInput
        value={name}
        onChangeText={(text) => {
          setName(text);

          if (text.trim() !== '') {
            setNameError('');
          }
        }}
        placeholder="Enter a task name"
        placeholderTextColor="#777"
        accessibilityLabel="Task name"
        style={[styles.input, nameError !== '' && styles.inputError]}
      />

      {nameError !== '' && (
        <Text accessibilityRole="alert" style={styles.error}>
          {nameError}
        </Text>
      )}

      <Text style={styles.label}>Description (optional)</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="What is this task about?"
        placeholderTextColor="#777"
        accessibilityLabel="Task description"
        multiline
        style={[styles.input, styles.multiline]}
      />

      <View style={styles.buttons}>
        <ActionButton label="Cancel" onPress={onCancel} />
        <ActionButton variant="edit" label="Save" onPress={handleSave} />
      </View>
    </View>
  );
}
