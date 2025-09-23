import type { CardsState } from './slices/cardsSlice';
import type { UiState } from './slices/uiSlice';

export type RootState = {
  cards: CardsState;
  ui: UiState;
};
