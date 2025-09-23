
export const colors = {
  navy: '#0C365A',
  green: '#01D167',
  greenDark: '#00B25A',
  white: '#FFFFFF',
  gray100: '#F4F8FB',
  gray200: '#E6EEF5',
  gray400: '#A0AEC0',
  textPrimary: '#25345F',
  textSecondary: '#222222',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

export const radii = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
};

export const typography = {
  title: { fontSize: 24, fontWeight: '800' as const },
  subtitle: { fontSize: 14, color: colors.textSecondary, opacity: 0.4 },
  button: { fontSize: 18, fontWeight: '700' as const },
  buttonGhost: { fontSize: 16, fontWeight: '700' as const },
  cardHolder: { fontSize: 22, fontWeight: '700' as const },
  cardNumber: { fontSize: 14, fontWeight: '600' as const, letterSpacing: 3.46 },
  cardMeta: { fontSize: 13, fontWeight: '600' as const, letterSpacing: 1.56 },
  cardCvv: { fontSize: 24, fontWeight: '600' as const, letterSpacing: 2.88 },
  balance: { fontSize: 28, fontWeight: '800' as const },
  currency: { fontSize: 12, fontWeight: '700' as const },
  hideButton: { fontSize: 12, fontWeight: '600' as const },
  syncText: { fontSize: 12, fontWeight: '500' as const },
  instruction: { fontSize: 16, fontWeight: '500' as const, lineHeight: 22 },
  input: { fontSize: 16, fontWeight: '500' as const },
};

export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  modal: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  hideButton: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
} as const;

export const dimensions = {
  button: {
    height: 56,
    borderRadius: 28,
  },
  input: {
    height: 56,
    borderRadius: 12,
  },
  card: {
    height: 220,
    borderRadius: 12,
  },
  icon: {
    small: 16,
    medium: 24,
    large: 32,
  },
} as const;


