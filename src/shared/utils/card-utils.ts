import { UI_CONSTANTS } from '../../core/constants';

/**
 * Formats a card number for display, splitting it into groups
 */
export const formatCardNumber = (number: string): string[] => {
  const compact = number.replace(/\s+/g, ' ').trim();
  
  if (compact.includes(' ')) {
    return compact.split(' ');
  }
  
  // Split into groups of 4 digits
  const groups: string[] = [];
  for (let i = 0; i < compact.length; i += UI_CONSTANTS.CARD_NUMBER_DIGITS_PER_GROUP) {
    groups.push(compact.slice(i, i + UI_CONSTANTS.CARD_NUMBER_DIGITS_PER_GROUP));
  }
  
  return groups;
};

/**
 * Generates a random card number for new cards
 */
export const generateCardNumber = (): string => {
  const groups = Array.from({ length: UI_CONSTANTS.CARD_NUMBER_GROUPS }, () => 
    Math.floor(1000 + Math.random() * 9000).toString()
  );
  return groups.join(' ');
};

/**
 * Generates a random expiry date (MM/YY)
 */
export const generateExpiryDate = (): string => {
  const month = String(Math.floor(1 + Math.random() * 12)).padStart(2, '0');
  const year = String(20 + Math.floor(Math.random() * 9)).padStart(2, '0');
  return `${month}/${year}`;
};

/**
 * Generates a random CVV
 */
export const generateCvv = (): string => {
  return String(Math.floor(100 + Math.random() * 900));
};

/**
 * Masks a card number for display (shows only last 4 digits)
 */
export const maskCardNumber = (number: string): string => {
  const groups = formatCardNumber(number);
  const lastGroup = groups[groups.length - 1] || '';
  const maskedGroups = groups.slice(0, -1).map(() => '••••');
  return [...maskedGroups, lastGroup].join(' ');
};

/**
 * Formats CVV for display (masks or shows based on visibility)
 */
export const formatCvv = (cvv: string, isVisible: boolean): string => {
  return isVisible ? cvv : UI_CONSTANTS.CVV_MASK;
};
