import { colors, spacing } from '@/src/core/theme/tokens';
import { buttonStyles } from '@/src/shared/utils/style-utils';
import { memo } from 'react';
import { ActivityIndicator, Pressable, PressableProps, StyleSheet, Text, View } from 'react-native';

type Props = PressableProps & { 
  label: string; 
  variant?: 'primary' | 'ghost';
  loading?: boolean;
  loadingText?: string;
};

const AppButtonImpl = ({ 
  label, 
  variant = 'primary', 
  loading = false, 
  loadingText, 
  style, 
  disabled,
  ...rest 
}: Props) => {
  const isDisabled = disabled || loading;
  const displayText = loading ? (loadingText || 'Loading...') : label;
  
  return (
    <Pressable
      style={({ pressed }) => [
        buttonStyles.base,
        variant === 'primary' ? buttonStyles.primary : buttonStyles.ghost,
        pressed && !isDisabled && { opacity: 0.8 },
        isDisabled && { opacity: 0.6 },
        style,
      ] as any}
      disabled={isDisabled}
      {...rest}
    >
      <View style={buttonStyles.content}>
        {loading && (
          <ActivityIndicator 
            size="small" 
            color={variant === 'primary' ? colors.white : colors.green}
            style={styles.loader}
          />
        )}
        <Text style={[
          variant === 'primary' ? buttonStyles.text : buttonStyles.textGhost,
          isDisabled && styles.disabledText
        ]}>
          {displayText}
        </Text>
      </View>
    </Pressable>
  );
};

export const AppButton = memo(AppButtonImpl);

const styles = StyleSheet.create({
  loader: {
    marginRight: spacing.sm,
  },
  disabledText: {
    opacity: 0.7,
  },
});


