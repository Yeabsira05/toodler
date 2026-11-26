import { Stack } from 'expo-router';
import { Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView
      style={Platform.OS === 'ios' ? { flex: 1 } : undefined}
    >
      <Stack
        screenOptions={{
          headerTintColor: 'black',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          ...(Platform.OS === 'ios'
            ? {
                headerTransparent: false,
                headerStyle: {
                  backgroundColor: '#fff',
                },
                headerBackButtonDisplayMode: 'minimal' as const,
              }
            : {}),
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Boards',
          }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
