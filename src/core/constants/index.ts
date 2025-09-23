// UI Constants
export const UI_CONSTANTS = {
  // Card dimensions
  CARD_WIDTH_MARGIN: 24,
  CARD_HEIGHT: 220,
  CARD_OVERLAP_OFFSET: 180,
  
  // Button dimensions
  BUTTON_HEIGHT: 56,
  BUTTON_BORDER_RADIUS: 28,
  
  // Input dimensions
  INPUT_HEIGHT: 56,
  INPUT_BORDER_RADIUS: 12,
  
  // Icon dimensions
  ICON_SIZE_SMALL: 16,
  ICON_SIZE_MEDIUM: 24,
  ICON_SIZE_LARGE: 32,
  
  // Animation durations
  ANIMATION_DURATION_FAST: 160,
  ANIMATION_DURATION_MEDIUM: 220,
  ANIMATION_DURATION_SLOW: 260,
  
  // Toast durations
  TOAST_DURATION_SHORT: 2000,
  TOAST_DURATION_MEDIUM: 3000,
  TOAST_DURATION_LONG: 5000,
  
  // Card number formatting
  CARD_NUMBER_GROUPS: 4,
  CARD_NUMBER_DIGITS_PER_GROUP: 4,
  CARD_NUMBER_MASK_CHAR: '•',
  
  // CVV formatting
  CVV_LENGTH: 3,
  CVV_MASK: '***',
  
  // Balance
  DEFAULT_BALANCE: '3,000',
  CURRENCY: 'S$',
} as const;

// String constants
export const STRINGS = {
  // Screen titles
  DEBIT_CARD_TITLE: 'Debit Card',
  ADD_CARD_TITLE: 'Add new card',
  
  // Labels
  AVAILABLE_BALANCE: 'Available balance',
  TOP_UP_ACCOUNT: 'Top-up account',
  FREEZE_CARD: 'Freeze card',
  UNFREEZE_CARD: 'Unfreeze card',
  ADD_NEW_CARD: 'Add new card',
  
  // Descriptions
  TOP_UP_DESCRIPTION: 'Deposit money to your account to use with card',
  CARD_FROZEN_DESCRIPTION: 'Your debit card is currently frozen',
  CARD_ACTIVE_DESCRIPTION: 'Your debit card is currently active',
  ENTER_CARDHOLDER_NAME: 'Enter cardholder name',
  ENTER_FULL_NAME_PLACEHOLDER: 'Enter full name',
  
  // Button text
  SHOW_CARD_NUMBER: 'Show card number',
  HIDE_CARD_NUMBER: 'Hide card number',
  ADDING_CARD: 'Adding Card...',
  SYNCING: 'Syncing...',
  
  // Toast messages
  COMING_SOON: 'Coming Soon! Stay Tuned',
  CARD_ADDED_SUCCESS: 'Card added successfully!',
  CARD_ADD_FAILED: 'Failed to add card. Please try again.',
  TOGGLE_FAILED: 'Failed to toggle card freeze',
  
  // Card details
  THRU_LABEL: 'Thru:',
  CVV_LABEL: 'CVV:',
} as const;

// App-level constants
export const APP_CONSTANTS = {
  STALE_REFRESH_MS: 5 * 1000,
};

// API Constants
export const API_CONSTANTS = {
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 0, // Disabled retry
  BASE_URL_DEV: 'http://192.168.29.17:3001/api',
  BASE_URL_PROD: 'https://your-production-api.com/api',
} as const;

// Test constants
export const TEST_CONSTANTS = {
  INITIAL_CARD_ID: 'c1',
  INITIAL_CARD_HOLDER: 'Mark Henry',
  INITIAL_CARD_NUMBER: '5647 3411 2413 2020',
  INITIAL_CARD_EXPIRY: '12/20',
  INITIAL_CARD_CVV: '456',
} as const;
