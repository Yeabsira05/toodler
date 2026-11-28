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
  task: {
    fontSize: 16,
    paddingVertical: 4,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
    gap: 12,
  },
});
