import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useToast } from '../contexts/toast-context';
import { ToastItem } from './toast';

const ToastContainerImpl = () => {
  const { toasts, hideToast } = useToast();

  if (toasts.length === 0) {
    return null;
  }

  return (
    <View style={styles.container} pointerEvents="box-none">
      {toasts.map((toast, index) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onRemove={hideToast}
        />
      ))}
    </View>
  );
};

export const ToastContainer = memo(ToastContainerImpl);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    pointerEvents: 'box-none',
  },
});
