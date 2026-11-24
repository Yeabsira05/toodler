import { periwinkle } from '@/styles/colors';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: periwinkle, // TODO Pick better color
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  image: {
    height: 200,
    width: 200,
  },
  paragraph: {
    textAlign: 'center',
    color: 'black',
  },
  button: {
    paddingTop: 10,
    marginTop: 30,
    paddingBottom: 10,
    paddingRight: 20,
    paddingLeft: 20,
    borderColor: 'white',
    borderWidth: 2,
    backgroundColor: periwinkle, // TODO Pick better color
  },
  buttonText: {
    color: 'white',
  },
});
