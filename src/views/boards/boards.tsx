import { Text, View } from 'react-native';
import styles from './style';

// List of all boards

export function Boards() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={styles.paragraph}>
        Here is where boards will belong! They will be displayed with name and
        photo, or something else, who knows what!
      </Text>
    </View>
  );
}
