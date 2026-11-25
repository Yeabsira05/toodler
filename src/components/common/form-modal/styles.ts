import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  modalContent: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});
