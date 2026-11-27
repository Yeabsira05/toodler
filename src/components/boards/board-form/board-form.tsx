import { Board } from '@/types/board';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import styles from './board-form.styles';

// A board as the form sees it: everything except the id (the store assigns that)
type BoardInput = Omit<Board, 'id'>;

// One optional error message per field, e.g. { name: 'Name is required' }
type BoardFormErrors = Partial<Record<keyof BoardInput, string>>;

interface BoardFormProps {
  initialValues?: BoardInput; // leave out for create, pass the board for edit
  onSave: (values: BoardInput) => void; // only called when the form is valid
  onCancel?: () => void;
  submitLabel?: string;
}

const emptyValues: BoardInput = {
  name: '',
  description: '',
  thumbnailPhoto: '',
};

function validate(values: BoardInput): BoardFormErrors {
  const errors: BoardFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Name is required';
  }

  const photo = values.thumbnailPhoto.trim();
  if (!photo) {
    errors.thumbnailPhoto = 'Thumbnail photo URL is required';
  } else if (!/^https?:\/\//.test(photo)) {
    errors.thumbnailPhoto = 'Must be a URL starting with http:// or https://';
  }

  // description is optional, so no check
  return errors;
}

export function BoardForm({
  initialValues = emptyValues,
  onSave: onSubmit,
  onCancel,
  submitLabel = 'Save',
}: BoardFormProps) {
  const [values, setValues] = useState<BoardInput>(initialValues);
  const [errors, setErrors] = useState<BoardFormErrors>({});

  // The generic input handler: one function for every field
  const handleChange = (field: keyof BoardInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear that field's error as soon as the user starts fixing it
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = () => {
    const newErrors = validate(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return; // invalid: errors are shown, nothing is saved
    }

    onSubmit({
      name: values.name.trim(),
      description: values.description.trim(),
      thumbnailPhoto: values.thumbnailPhoto.trim(),
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput
        style={[styles.input, errors.name && styles.inputError]}
        value={values.name}
        onChangeText={(text) => handleChange('name', text)}
        placeholder="e.g. Trip to Iceland"
        placeholderTextColor="#777"
      />
      {errors.name && <Text style={styles.error}>{errors.name}</Text>}

      <Text style={styles.label}>Description (optional)</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        value={values.description}
        onChangeText={(text) => handleChange('description', text)}
        placeholder="What is this board for?"
        placeholderTextColor="#777"
        multiline
      />

      <Text style={styles.label}>Thumbnail photo URL</Text>
      <TextInput
        style={[styles.input, errors.thumbnailPhoto && styles.inputError]}
        value={values.thumbnailPhoto}
        onChangeText={(text) => handleChange('thumbnailPhoto', text)}
        placeholder="https://..."
        autoCapitalize="none"
        autoCorrect={false}
        placeholderTextColor="#777"
        keyboardType="url"
      />
      {errors.thumbnailPhoto && (
        <Text style={styles.error}>{errors.thumbnailPhoto}</Text>
      )}

      <View style={styles.buttons}>
        {onCancel && (
          <Pressable style={styles.button} onPress={onCancel}>
            <Text>Cancel</Text>
          </Pressable>
        )}
        <Pressable
          style={[styles.button, styles.submitButton]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitText}>{submitLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}
