import { ErrorScreen } from '@/src/shared/components/error-screen';
import { PropsWithChildren, useEffect, useState } from 'react';
import { View } from 'react-native';
import { Provider } from 'react-redux';
import { ToastContainer } from '../../shared/components/toast-container';
import { ToastProvider } from '../../shared/contexts/toast-context';
import { store } from '../../store';

export function AppProvider({ children }: PropsWithChildren) {
  const [hasGlobalError, setHasGlobalError] = useState(false);

  useEffect(() => {
    const prev = (global as any).ErrorUtils?.getGlobalHandler?.();
    const handler = (_error: unknown, _isFatal?: boolean) => {
      setHasGlobalError(true);
    };
    (global as any).ErrorUtils?.setGlobalHandler?.(handler);
    return () => {
      prev && (global as any).ErrorUtils?.setGlobalHandler?.(prev);
    };
  }, []);

  const content = hasGlobalError ? (
    <ErrorScreen />
  ) : (
    <View style={{ flex: 1 }}>
      {children}
      <ToastContainer />
    </View>
  );

  return (
    <Provider store={store}>
      <ToastProvider>
        {content}
      </ToastProvider>
    </Provider>
  );
}


