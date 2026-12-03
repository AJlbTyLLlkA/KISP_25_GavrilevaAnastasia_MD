import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="profile" options={{ title: 'Мой профиль', headerBackTitle: 'Назад' }} />
      <Stack.Screen name="booking" options={{ title: 'Бронирование', headerBackTitle: 'Назад' }} />
    </Stack>
  );
}