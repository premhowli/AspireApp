import type { Card } from '@/src/services/api/cards';
import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../index';

export const selectCardsState = (state: RootState) => state.cards;
export const selectUiState = (state: RootState) => state.ui;

export const selectCardsById = createSelector(selectCardsState, s => s.byId);
export const selectCardsOrder = createSelector(selectCardsState, s => s.order);

export const selectCards = createSelector(selectCardsById, selectCardsOrder, (byId, order) => order.map(id => byId[id]).filter(Boolean as any) as Card[]);

export const selectStatus = createSelector(selectCardsState, s => s.status);
export const selectTogglingById = createSelector(selectCardsState, s => s.togglingById);
export const selectActiveCardId = createSelector(selectUiState, u => u.activeCardId);

export const selectActiveCard = createSelector(selectCards, selectActiveCardId, (cards, id) => {
  const fallback = cards[0] || null;
  if (!id) return fallback;
  return cards.find(c => c.id === id) || fallback;
});

export const selectIsTogglingForActive = createSelector(selectTogglingById, selectActiveCardId, (map, id) => !!(id && map[id]));
