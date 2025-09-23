import { FreezeLogo } from '@/assets/icons';
import { colors, radii, spacing } from '@/src/core/theme/tokens';
import { memo } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

type Props = {
  children?: React.ReactNode;
  isFrozen?: boolean;
};

const CardSurfaceImpl = ({ children, isFrozen = false }: Props) => {
  return (
    <View style={styles.container}>
      <View style={[styles.shadowBase]} />
      <View style={styles.card}>
        {children}
        {isFrozen && (
          <View style={styles.frozenOverlay}>
            <View style={styles.frozenIcon}>
              <FreezeLogo width={32} height={32} />
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

export const CardSurface = memo(CardSurfaceImpl);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 220,
    borderRadius: radii.lg,
    position: 'relative',
  },
  shadowBase: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: radii.lg,
  },
  card: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: radii.lg,
    backgroundColor: colors.green,
    padding: spacing.xl,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 1 },
    elevation: Platform.select({ android: 6, default: 0 }),
  },
  frozenOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frozenIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});


