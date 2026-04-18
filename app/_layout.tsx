import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRootNavigationState, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { Provider, useSelector } from 'react-redux';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { RootState, store } from '@/store';

export const unstable_settings = {
  anchor: '(tabs)',
};

function AuthGate() {
  const router = useRouter();
  const segments = useSegments();
  const navState = useRootNavigationState();
  const currentUserEmail = useSelector(
    (state: RootState) => state.auth.currentUserEmail
  );

  useEffect(() => {
    if (!navState?.key) return;
    const first = segments[0] as string | undefined;
    const inAuthScreen = first === 'login' || first === 'signup';
    const atRoot = first === undefined;

    const timer = setTimeout(() => {
      if (!currentUserEmail && !inAuthScreen) {
        router.replace('/login');
      } else if (currentUserEmail && (inAuthScreen || atRoot)) {
        router.replace('/(tabs)');
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [currentUserEmail, segments, router, navState?.key]);

  return null;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <Provider store={store}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <AuthGate />
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="signup" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="food/[id]" options={{ headerShown: false, presentation: 'card' }} />
          <Stack.Screen name="checkout" options={{ headerShown: false, presentation: 'modal' }} />
          <Stack.Screen name="tracking" options={{ headerShown: false, gestureEnabled: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </Provider>
  );
}
