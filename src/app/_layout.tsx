import { Stack } from 'expo-router'
import { MaterialCommunityIcons } from '@expo/vector-icons'

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  )
}
