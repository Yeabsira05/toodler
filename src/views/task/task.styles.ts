import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  headerTitle: {
    // checkbox and name side by side
    flexDirection: 'row', 
    alignItems: 'center',
    gap: 6,
    // lets a long name shrink so it doesn't cover the Move button, bc that's no fun
    flexShrink: 1, 
  },
  headerCheckbox: {
    fontSize: 20,
  },
  headerName: {
    // long names get cut off with ... instead of overflowing
    flexShrink: 1, 
    fontSize: 17,
    fontWeight: 'bold', // matches the other headers, like in layout
    color: 'black',
  },
});
