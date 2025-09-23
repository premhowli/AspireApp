import { ErrorBoundary } from '@/src/shared/components/error-boundary';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { AppProvider } from '../src/core/providers/app-provider';

export default function RootLayout() {
  return (
    <AppProvider>
      <ErrorBoundary>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen 
            name="add-card-modal" 
            options={{ 
              headerShown: false,
              presentation: 'transparentModal',
              animation: 'slide_from_bottom',
              gestureEnabled: true,
              gestureDirection: 'vertical'
            }} 
          />
        </Stack>
        <StatusBar style="auto" />
      </ErrorBoundary>
    </AppProvider>
  );
}
