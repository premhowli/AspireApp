// Formatting utilities

export const formatCurrency = (amount: number, currency: string = 'S$'): string => {
  return `${currency}${amount.toLocaleString()}`;
};

export const formatCardNumber = (number: string, mask: boolean = false): string => {
  const cleanNumber = number.replace(/\s/g, '');
  const groups = cleanNumber.match(/.{1,4}/g) || [];
  
  if (mask) {
    return groups.map((group, index) => 
      index < groups.length - 1 ? '••••' : group
    ).join(' ');
  }
  
  return groups.join(' ');
};

export const formatExpiryDate = (date: string): string => {
  // Ensure MM/YY format
  const cleanDate = date.replace(/\D/g, '');
  if (cleanDate.length >= 4) {
    return `${cleanDate.slice(0, 2)}/${cleanDate.slice(2, 4)}`;
  }
  return date;
};

export const formatCvv = (cvv: string, mask: boolean = false): string => {
  if (mask) return '***';
  return cvv;
};

export const formatPhoneNumber = (phone: string): string => {
  const cleanPhone = phone.replace(/\D/g, '');
  if (cleanPhone.length >= 10) {
    return `+${cleanPhone.slice(0, 2)} ${cleanPhone.slice(2, 7)} ${cleanPhone.slice(7)}`;
  }
  return phone;
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

export const capitalizeFirst = (text: string): string => {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

export const formatDate = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatTime = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};
