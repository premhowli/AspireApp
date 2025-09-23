// Validation utilities

export const isValidCardHolderName = (name: string): boolean => {
  return name.trim().length >= 2 && /^[a-zA-Z\s]+$/.test(name.trim());
};

export const isValidCardNumber = (number: string): boolean => {
  // Basic validation - should be 16 digits with optional spaces
  const cleanNumber = number.replace(/\s/g, '');
  return /^\d{16}$/.test(cleanNumber);
};

export const isValidExpiryDate = (expiry: string): boolean => {
  // Format: MM/YY
  const regex = /^(0[1-9]|1[0-2])\/\d{2}$/;
  if (!regex.test(expiry)) return false;
  
  const [month, year] = expiry.split('/');
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear() % 100;
  const currentMonth = currentDate.getMonth() + 1;
  
  const cardYear = parseInt(year, 10);
  const cardMonth = parseInt(month, 10);
  
  if (cardYear < currentYear) return false;
  if (cardYear === currentYear && cardMonth < currentMonth) return false;
  
  return true;
};

export const isValidCvv = (cvv: string): boolean => {
  return /^\d{3,4}$/.test(cvv);
};

export const validateCardData = (data: {
  holderName: string;
  number: string;
  expiry: string;
  cvv: string;
}): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!isValidCardHolderName(data.holderName)) {
    errors.push('Cardholder name must be at least 2 characters and contain only letters');
  }
  
  if (!isValidCardNumber(data.number)) {
    errors.push('Card number must be 16 digits');
  }
  
  if (!isValidExpiryDate(data.expiry)) {
    errors.push('Expiry date must be in MM/YY format and not expired');
  }
  
  if (!isValidCvv(data.cvv)) {
    errors.push('CVV must be 3-4 digits');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};
