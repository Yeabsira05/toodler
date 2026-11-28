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
    // checkbox and name side by side yay
    flexDirection: 'row', 
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    fontSize: 20,
  },
  task: {
    // long names wrap instead of pushing off the screen
    flex: 1,
    fontSize: 16,
    paddingVertical: 4,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
});
