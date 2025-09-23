import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Card } from '../../services/api/cards';

const initialCard: Card = {
  id: 'c1',
  holderName: 'Mark Henry',
  number: '5647 3411 2413 2020',
  expiry: '12/20',
  cvv: '456',
  isFrozen: false,
  createdAt: '2025-10-20T10:30:00Z',
  updatedAt: '2025-10-20T10:30:00Z',
};

export type CardsStatus = 'idle' | 'syncing' | 'adding';

export interface CardsState {
  byId: Record<string, Card>;
  order: string[];
  status: CardsStatus;
  togglingById: Record<string, boolean>;
  lastSync: string | null;
  error: string | null;
}

const initialState: CardsState = {
  byId: { [initialCard.id]: initialCard },
  order: [initialCard.id],
  status: 'idle',
  togglingById: {},
  lastSync: null,
  error: null,
};

function toNormalized(list: Card[]) {
  const byId: Record<string, Card> = {};
  const order: string[] = [];
  list.forEach(c => { byId[c.id] = c; order.push(c.id); });
  return { byId, order };
}

export const cardsSlice = createSlice({
  name: 'cards',
  initialState,
  reducers: {
    setStatus: (state, action: PayloadAction<CardsStatus>) => {
      state.status = action.payload;
    },
    setTogglingForId: (state, action: PayloadAction<{ id: string; value: boolean }>) => {
      const { id, value } = action.payload;
      state.togglingById[id] = value;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    setCards: (state, action: PayloadAction<Card[] | undefined>) => {
      const list = action.payload ?? [];
      const { byId, order } = toNormalized(list);
      state.byId = byId;
      state.order = order;
      state.lastSync = new Date().toISOString();
      state.error = null;
    },

    addCard: (state, action: PayloadAction<Card>) => {
      const c = action.payload;
      state.byId[c.id] = c;
      state.order.push(c.id);
      state.lastSync = new Date().toISOString();
      state.error = null;
    },

    updateCard: (state, action: PayloadAction<Card>) => {
      const c = action.payload;
      if (state.byId[c.id]) {
        state.byId[c.id] = c;
      }
      state.lastSync = new Date().toISOString();
      state.error = null;
    },

    removeCard: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.byId[id]) {
        delete state.byId[id];
      }
      state.order = (state.order || []).filter(x => x !== id);
      state.lastSync = new Date().toISOString();
      state.error = null;
    },

    // Remote is source of truth. If remote returns empty, keep single initial placeholder card.
    syncCards: (state, action: PayloadAction<Card[] | undefined>) => {
      const remoteCards = action.payload ?? [];
      const nextList = remoteCards.length > 0 ? remoteCards : [initialCard];
      const normalized = toNormalized(nextList);
      state.byId = normalized.byId;
      state.order = normalized.order;
      state.lastSync = new Date().toISOString();
      state.error = null;
    },

    resetCards: (state) => {
      const { byId, order } = toNormalized([initialCard]);
      state.byId = byId;
      state.order = order;
      state.status = 'idle';
      state.togglingById = {};
      state.lastSync = null;
      state.error = null;
    },
  },
});

export const {
  setStatus,
  setTogglingForId,
  setError,
  setCards,
  addCard,
  updateCard,
  removeCard,
  syncCards,
  resetCards,
} = cardsSlice.actions;

export default cardsSlice.reducer;
