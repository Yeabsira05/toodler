import { createGreen, deleteRed, editBlue } from '@/styles/colors';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  base: {
    paddingHorizontal: 16,
    minHeight: 44,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 1,
  },
  create: {
    backgroundColor: createGreen,
  },
  edit: {
    backgroundColor: editBlue,
  },
  delete: {
    backgroundColor: deleteRed,
  },
  default: {
    backgroundColor: editBlue,
  },
  pressed: {
    opacity: 0.7,
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
  },
  compact: {
    paddingHorizontal: 10,
    minHeight: 38,
    fontSize: 13,
  },
});
