import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0f172a',
          },
          headerTintColor: '#f1f5f9',
          headerTitleStyle: {
            fontWeight: '600',
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: '#020617',
          },
        }}
      >
        <Stack.Screen 
          name="index" 
          options={{ title: 'My Journal', headerTitleAlign: 'center' }} 
        />
        <Stack.Screen 
          name="write" 
          options={{ 
            title: 'Write Memory',
            presentation: 'modal',
            headerStyle: {
              backgroundColor: '#1e293b',
            },
          }} 
        />
        <Stack.Screen 
            name="add-city" 
            options={{ 
                title: 'Add City',
                presentation: 'modal',
            }} 
        />
      </Stack>
    </>
  );
}