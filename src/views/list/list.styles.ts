import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1 },
  content: { flexGrow: 1, padding: 16 }, // flexGrow lets the empty message fill the space
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
});
