import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';

export default function Layout() {
  return (
    <>
      <StatusBar hidden={true} />
      <Stack 
        initialRouteName="onboarding"
        screenOptions={{
          headerShown: false,
          navigationBarHidden: true,
        }}
      />
    </>
  );
}
