import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 90, // Fix the message not being centered due to headers
  },
  message: {
    textAlign: 'center',
  },
});
