import { colors, radii, spacing, typography } from '@/src/core/theme/tokens';
import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type OptionRowProps = {
  title: string;
  subtitle?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  disabled?: boolean;
  testID?: string;
  onPress?: () => void;
  pressable?: boolean;
};

const OptionRowImpl = ({ 
  title, 
  subtitle, 
  left, 
  right, 
  disabled = false, 
  testID, 
  onPress, 
  pressable = false 
}: OptionRowProps) => {
  const handlePress = useCallback(() => {
    if (!disabled && onPress) {
      onPress();
    }
  }, [disabled, onPress]);

  const content = (
    <>
      {!!left && <View style={styles.left}>{left}</View>}
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {!!right && <View style={styles.right}>{right}</View>}
    </>
  );

  if (pressable && onPress) {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.container,
          disabled && styles.containerDisabled,
          pressed && styles.containerPressed,
        ]}
        onPress={handlePress}
        disabled={disabled}
        testID={testID}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <View style={[styles.container, disabled && styles.containerDisabled]} testID={testID}>
      {content}
    </View>
  );
};

export const OptionRow = memo(OptionRowImpl);
OptionRow.displayName = 'OptionRow';

export const IconCircle = memo(({ children }: { children?: React.ReactNode }) => (
  <View style={styles.iconCircle}>{children}</View>
));
IconCircle.displayName = 'IconCircle';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.md,
    paddingVertical: spacing.lg,
  },
  containerDisabled: {
    opacity: 0.6,
  },
  containerPressed: {
    //backgroundColor: colors.gray100,
    opacity: 0.8,
  },
  left: {
    marginRight: spacing.md,
  },
  content: {
    flex: 1,

  },
  title: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '500',
    //lineHeight: 12,
  },
  subtitle: {
    marginTop: 2,
    ...typography.subtitle,
  },
  right: {
    marginLeft: spacing.lg,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: radii.pill,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
});


