import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, padding: 16 },
  list: {
    padding: 12,
    marginBottom: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#03a1fc',
  },
  listName: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  task: { fontSize: 16, paddingVertical: 4 },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
  },
});
