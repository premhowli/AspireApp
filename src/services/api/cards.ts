import { generateCardNumber, generateCvv, generateExpiryDate } from '../../shared/utils/card-utils';
import { api } from './client';

export interface Card {
  id: string;
  holderName: string;
  number: string; // masked for display elsewhere
  expiry: string; // MM/YY
  cvv: string; // stored here only for mock
  isFrozen: boolean;
  createdAt: string;
  updatedAt: string;
}

export async function listCards(): Promise<Card[]> {
  return api.get<Card[]>('/cards');
}

export async function createCard(holderName: string): Promise<Card> {
  const newCard: Omit<Card, 'id'> = {
    holderName,
    number: generateCardNumber(),
    expiry: generateExpiryDate(),
    cvv: generateCvv(),
    isFrozen: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  return api.post<Card>('/cards', newCard);
}

export async function toggleFreeze(cardId: string): Promise<Card | undefined> {
  return api.patch<Card>(`/cards/${cardId}/toggle-freeze`);
}

export async function getCardStats(cardId: string): Promise<Record<string, unknown>> {
  return api.get<Record<string, unknown>>(`/cards/${cardId}/stats`);
}

// test-only helper
export const __resetCardsApiForTest = (): void => {
  // This would need to be implemented in the JSON server
  console.warn('Reset not implemented for JSON server');
};


