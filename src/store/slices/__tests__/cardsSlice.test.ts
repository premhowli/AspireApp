import type { Card } from '@/src/services/api/cards';
import reducer, { addCard, setCards, syncCards, updateCard, type CardsState } from '../cardsSlice';

describe('cardsSlice reducer', () => {
  const baseState: CardsState = {
    byId: {
      c1: {
        id: 'c1', holderName: 'Mark Henry', number: '1111', expiry: '12/20', cvv: '123', isFrozen: false, createdAt: '', updatedAt: ''
      },
    },
    order: ['c1'],
    status: 'idle',
    togglingById: {},
    lastSync: null,
    error: null,
  };

  it('sets cards (overwrite)', () => {
    const cards: Card[] = [
      { id: 'r1', holderName: 'A', number: '1', expiry: '01/30', cvv: '111', isFrozen: false, createdAt: '', updatedAt: '' },
    ];
    const next = reducer(baseState, setCards(cards));
    expect(next.order).toEqual(['r1']);
    expect(next.byId['r1']).toMatchObject(cards[0]);
    expect(next.error).toBeNull();
  });

  it('adds card', () => {
    const newCard: Card = { id: 'n1', holderName: 'B', number: '2', expiry: '02/30', cvv: '222', isFrozen: false, createdAt: '', updatedAt: '' };
    const next = reducer(baseState, addCard(newCard));
    expect(next.byId['n1']).toBeTruthy();
    expect(next.order.includes('n1')).toBe(true);
  });

  it('updates card', () => {
    const updated: Card = { ...baseState.byId['c1'], isFrozen: true };
    const next = reducer(baseState, updateCard(updated));
    expect(next.byId['c1'].isFrozen).toBe(true);
  });

  it('syncCards remote overwrite with placeholder fallback', () => {
    const local: CardsState = {
      ...baseState,
      byId: {
        ...baseState.byId,
        'l-only': { id: 'l-only', holderName: 'L', number: '3', expiry: '03/30', cvv: '333', isFrozen: false, createdAt: '', updatedAt: '' }
      },
      order: ['c1', 'l-only'],
    };
    const remote: Card[] = [
      { id: 'r1', holderName: 'R', number: '9', expiry: '09/30', cvv: '999', isFrozen: false, createdAt: '', updatedAt: '' },
    ];
    const next = reducer(local, syncCards(remote));
    expect(next.order).toEqual(['r1']);
    expect(next.byId['r1']).toBeTruthy();
  });

  it('syncCards keeps initial default when remote is empty', () => {
    const local = baseState;
    const next = reducer(local, syncCards([]));
    expect(next.order).toEqual(['c1']);
    expect(next.byId['c1']).toBeTruthy();
  });
});
