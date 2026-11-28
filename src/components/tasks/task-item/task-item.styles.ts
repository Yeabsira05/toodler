import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#2196F3',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    gap: 8,
  },
  row: {
    flexDirection: 'row', // checkbox and name side by side
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    fontSize: 20,
  },
  task: {
    flex: 1, // long names wrap instead of pushing off the screen
    fontSize: 16,
    paddingVertical: 4,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
});
