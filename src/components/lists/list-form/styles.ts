import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    gap: 4,
  },
  label: {
    fontWeight: 'bold',
    color: '#111',
    marginTop: 12,
  },
  input: {
    backgroundColor: 'white',
    color: '#111',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
  },
  inputError: {
    borderWidth: 2,
    borderColor: '#B91C1C',
  },
  error: {
    color: '#B91C1C',
    backgroundColor: '#FEF2F2',
    fontWeight: 'bold',
    padding: 10,
    marginTop: 6,
    borderRadius: 6,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  picker: {
    color: '#111',
  },
  colorPreview: {
    height: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    marginTop: 8,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 20,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: 'white',
  },
  buttonText: {
    color: '#111',
  },
  submitButton: {
    backgroundColor: '#42638E',
    borderColor: '#42638E',
  },
  submitText: {
    color: 'white',
  },
  pickerItem: {
    color: '#111',
    fontSize: 18,
  },
});
