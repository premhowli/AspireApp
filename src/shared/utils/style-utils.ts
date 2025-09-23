import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { colors, dimensions, radii, shadows, spacing, typography } from '../../core/theme/tokens';

// Common style patterns
export const commonStyles = StyleSheet.create({
  // Layout
  flex1: { flex: 1 },
  flexRow: { flexDirection: 'row' },
  flexColumn: { flexDirection: 'column' },
  centerContent: { 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  spaceBetween: { 
    justifyContent: 'space-between' 
  },
  alignCenter: { 
    alignItems: 'center' 
  },
  justifyCenter: { 
    justifyContent: 'center' 
  },
  
  // Positioning
  absoluteFill: { 
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  absolute: { 
    position: 'absolute' 
  },
  relative: { 
    position: 'relative' 
  },
  
  // Spacing
  paddingHorizontal: { 
    paddingHorizontal: spacing.xl 
  },
  paddingVertical: { 
    paddingVertical: spacing.lg 
  },
  marginTop: { 
    marginTop: spacing.xl 
  },
  marginBottom: { 
    marginBottom: spacing.xl 
  },
  
  // Borders
  rounded: { 
    borderRadius: radii.md 
  },
  roundedLarge: { 
    borderRadius: radii.lg 
  },
  roundedPill: { 
    borderRadius: radii.pill 
  },
  
  // Shadows
  cardShadow: shadows.card,
  modalShadow: shadows.modal,
  buttonShadow: shadows.hideButton,
  
  // Text
  textCenter: { 
    textAlign: 'center' as const 
  },
  textLeft: { 
    textAlign: 'left' as const 
  },
  textRight: { 
    textAlign: 'right' as const 
  },
  
  // Opacity
  disabled: { 
    opacity: 0.6 
  },
  pressed: { 
    opacity: 0.8 
  },
});

// Button styles
export const buttonStyles = StyleSheet.create({
  base: {
    height: dimensions.button.height,
    borderRadius: dimensions.button.borderRadius,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  primary: {
    backgroundColor: colors.green,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.green,
  },
  disabled: {
    opacity: 0.6,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: colors.white,
    ...typography.button,
  },
  textGhost: {
    color: colors.green,
    ...typography.buttonGhost,
  },
});

// Input styles
export const inputStyles = StyleSheet.create({
  base: {
    height: dimensions.input.height,
    borderRadius: dimensions.input.borderRadius,
    paddingHorizontal: spacing.lg,
    fontSize: 16,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  focused: {
    borderColor: colors.green,
  },
  disabled: {
    backgroundColor: colors.gray100,
    opacity: 0.6,
  },
  error: {
    borderColor: '#FF0000', // Red color for error states
  },
});

// Card styles
export const cardStyles = StyleSheet.create({
  base: {
    height: dimensions.card.height,
    borderRadius: dimensions.card.borderRadius,
    padding: spacing.xl,
    ...shadows.card,
  },
  frozen: {
    opacity: 0.6,
  },
});

// Icon styles
export const iconStyles = StyleSheet.create({
  small: {
    width: dimensions.icon.small,
    height: dimensions.icon.small,
  },
  medium: {
    width: dimensions.icon.medium,
    height: dimensions.icon.medium,
  },
  large: {
    width: dimensions.icon.large,
    height: dimensions.icon.large,
  },
  circle: {
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

// Utility functions for creating dynamic styles
export const createPressableStyle = (
  baseStyle: ViewStyle,
  isPressed: boolean,
  isDisabled: boolean = false
): ViewStyle => {
  return {
    ...baseStyle,
    ...(isPressed && !isDisabled && commonStyles.pressed),
    ...(isDisabled && commonStyles.disabled),
  };
};

export const createTextStyle = (
  baseStyle: TextStyle,
  variant: 'primary' | 'secondary' | 'disabled' = 'primary'
): TextStyle => {
  const variantStyles = {
    primary: { color: colors.textPrimary },
    secondary: { color: colors.textSecondary },
    disabled: { color: colors.gray400, opacity: 0.6 },
  };
  
  return {
    ...baseStyle,
    ...variantStyles[variant],
  };
};

// Style composition helpers
export const combineStyles = (...styles: (ViewStyle | TextStyle | undefined)[]): ViewStyle | TextStyle => {
  return StyleSheet.flatten(styles.filter(Boolean));
};
