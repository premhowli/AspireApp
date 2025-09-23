import { colors, radii, spacing, typography } from '@/src/core/theme/tokens';
import { formatCardNumberDisplay } from '@/src/shared/utils';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface CardNumberDisplayProps {
  number: string;
  isHidden: boolean;
}

const CardNumberDisplayImpl = ({ number, isHidden }: CardNumberDisplayProps) => {
  const groups = formatCardNumberDisplay(number);
  const [first, second, third, lastFour] = groups;

  const renderDotGroup = (key: string) => (
    <View key={key} style={styles.dotGroup}>
      {Array.from({ length: 4 }).map((_, idx) => (
        <View key={`${key}-${idx}`} style={styles.dot} />
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Base text - always rendered for layout stability */}
      <View style={[styles.numberRow, isHidden && styles.hidden]}>
        <Text style={styles.number}>{first}</Text>
        <View style={styles.gap} />
        <Text style={styles.number}>{second}</Text>
        <View style={styles.gap} />
        <Text style={styles.number}>{third}</Text>
        <View style={styles.gap} />
        <Text style={styles.numberLast}>{lastFour}</Text>
      </View>

      {/* Mask overlay */}
      <View style={[styles.maskOverlay, { opacity: isHidden ? 1 : 0 }]} pointerEvents="none">
        <View style={styles.numberRow}>
          {renderDotGroup('g1')}
          {renderDotGroup('g2')}
          {renderDotGroup('g3')}
          <Text style={styles.numberLast}>{lastFour}</Text>
        </View>
      </View>
    </View>
  );
};

export const CardNumberDisplay = memo(CardNumberDisplayImpl);

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    justifyContent: 'center',
  },
  numberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hidden: {
    opacity: 0,
  },
  maskOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  number: {
    color: colors.white,
    ...typography.cardNumber,
  },
  numberLast: {
    color: colors.white,
    ...typography.cardNumber,
  },
  gap: {
    width: 12,
  },
  dotGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radii.xs,
    backgroundColor: colors.white,
    marginRight: spacing.xs,
  },
});
