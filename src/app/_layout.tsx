import {
  Stack,
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from 'expo-router';

import { Platform, useColorScheme } from 'react-native';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider
      value={
        Platform.OS === 'web'
          ? DefaultTheme
          : colorScheme === 'dark'
            ? DarkTheme
            : DefaultTheme
      }
    >
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />
      </Stack>
    </ThemeProvider>
  );
}