export function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

export function noop(): void {}

// Export all utility functions
export * from './array-utils';
export { apiLogger, componentLogger, Logger, logger, storeLogger } from './logger';
export * from './style-utils';
export * from './validation';

// Export specific functions to avoid naming conflicts
export {
  formatCardNumber as formatCardNumberDisplay,
  formatCvv as formatCvvDisplay,
  generateCardNumber, generateCvv, generateExpiryDate
} from './card-utils';

export {
  capitalizeFirst, formatCardNumber, formatCurrency, formatCvv, formatDate, formatExpiryDate, formatPhoneNumber, formatTime, truncateText
} from './formatting';


