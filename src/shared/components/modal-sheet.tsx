import React, { memo, useCallback, useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, View, ViewStyle } from 'react-native';

interface ModalSheetProps {
  onDismiss?: () => void;
  children: (close: () => void) => React.ReactNode;
  sheetStyle?: ViewStyle;
  backdropOpacity?: number; // 0..1, default 0.35
}

const ModalSheetImpl: React.FC<ModalSheetProps> = ({
  onDismiss,
  children,
  sheetStyle,
  backdropOpacity = 0.35,
}) => {
  const { height } = Dimensions.get('window');
  const backdrop = useRef(new Animated.Value(0)).current;
  const sheet = useRef(new Animated.Value(1)).current; // 1 => offscreen, 0 => onscreen

  useEffect(() => {
    Animated.parallel([
      Animated.timing(backdrop, {
        toValue: 1,
        duration: 180,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(sheet, {
        toValue: 0,
        duration: 260,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [backdrop, sheet]);

  const close = useCallback(() => {
    Animated.parallel([
      Animated.timing(backdrop, {
        toValue: 0,
        duration: 160,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(sheet, {
        toValue: 1,
        duration: 220,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      onDismiss?.();
    });
  }, [backdrop, sheet, onDismiss]);

  return (
    <View style={StyleSheet.absoluteFill}>
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,1)', opacity: backdrop.interpolate({ inputRange: [0, 1], outputRange: [0, backdropOpacity] }) }]}
      />
      <Animated.View
        style={[
          styles.sheet,
          sheetStyle,
          { transform: [{ translateY: sheet.interpolate({ inputRange: [0, 1], outputRange: [0, height] }) }] },
        ]}
      >
        {children(close)}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  sheet: {
    flex: 1,
  },
});

export const ModalSheet = memo(ModalSheetImpl);


