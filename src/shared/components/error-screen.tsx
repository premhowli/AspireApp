import { colors, radii, spacing, typography } from '@/src/core/theme/tokens';
import React from 'react';
import { DevSettings, Pressable, StyleSheet, Text, View } from 'react-native';

export function ErrorScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Something went wrong</Text>
      <Text style={styles.subtitle}>Please reload the app.</Text>
      <Pressable onPress={() => DevSettings.reload()} style={styles.button} accessibilityRole="button">
        <Text style={styles.buttonText}>Reload</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.subtitle,
    color: colors.textPrimary,
    marginBottom: spacing.xl,
  },
  button: {
    backgroundColor: colors.green,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderRadius: radii.pill,
  },
  buttonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
});


