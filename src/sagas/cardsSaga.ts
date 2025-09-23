import { PayloadAction } from '@reduxjs/toolkit';
import { call, put, select, takeEvery, takeLeading } from 'redux-saga/effects';
import { createCard, listCards, toggleFreeze } from '../services/api/cards';
import { RootState } from '../store';
import {
  addCard,
  CardsState,
  setCards,
  setError,
  setStatus,
  setTogglingForId,
  syncCards,
  updateCard,
} from '../store/slices/cardsSlice';
import { setActiveCardId, setInitialized } from '../store/slices/uiSlice';

export const CARDS_ACTIONS = {
  INITIALIZE_CARDS: 'cards/initializeCards',
  SYNC_CARDS: 'cards/syncCards',
  ADD_CARD_REQUEST: 'cards/addCardRequest',
  TOGGLE_CARD_REQUEST: 'cards/toggleCardRequest',
} as const;

export type CardsActionType = typeof CARDS_ACTIONS[keyof typeof CARDS_ACTIONS];

export const initializeCards = () => ({ type: CARDS_ACTIONS.INITIALIZE_CARDS });
export const syncCardsRequest = () => ({ type: CARDS_ACTIONS.SYNC_CARDS });
export const addCardRequest = (holderName: string) => ({ type: CARDS_ACTIONS.ADD_CARD_REQUEST, payload: holderName });
export const toggleCardRequest = (cardId: string) => ({ type: CARDS_ACTIONS.TOGGLE_CARD_REQUEST, payload: cardId });

const getCardsState = (state: RootState): CardsState => state.cards;

function* initializeCardsSaga(): Generator<any, void, any> {
  try {
    yield put(setStatus('syncing'));
    yield put(setError(null));
    const result = yield call(listCards);
    const data = Array.isArray(result) ? result : [];
    yield put(setCards(data));
    // Ensure a valid active card after first load
    const activeId: string | null = (yield select((s: RootState) => s.ui.activeCardId)) as any;
    const firstId = data[0]?.id ?? null;
    if (!activeId || (activeId && firstId && !data.find(c => c.id === activeId))) {
      yield put(setActiveCardId(firstId));
    }
    yield put(setInitialized(true));
  } catch (error) {
    yield put(setError(null));
    yield put(setInitialized(true));
  } finally {
    yield put(setStatus('idle'));
  }
}

function* syncCardsSaga(): Generator<any, void, any> {
  const currentState: CardsState = yield select(getCardsState);
  if (currentState.status === 'syncing') {
    return; // guard: avoid overlapping syncs
  }
  try {
    yield put(setStatus('syncing'));
    yield put(setError(null));

    const result = yield call(listCards);
    const remoteCards = Array.isArray(result) ? result : [];

    // Remote overwrites local with placeholder fallback handled in reducer
    yield put(syncCards(remoteCards));

    // After sync, ensure activeCardId exists; if not, set to first
    const activeId: string | null = (yield select((s: RootState) => s.ui.activeCardId)) as any;
    const newOrder: string[] = (yield select((s: RootState) => s.cards.order)) as any;
    const firstId = newOrder[0] ?? null;
    if (!activeId || (activeId && !newOrder.includes(activeId))) {
      yield put(setActiveCardId(firstId));
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Sync failed';
    yield put(setError(errorMessage));
  } finally {
    yield put(setStatus('idle'));
  }
}

function* addCardSaga(action: PayloadAction<string>): Generator<any, void, any> {
  try {
    yield put(setStatus('adding'));
    yield put(setError(null));
    const created = yield call(createCard, action.payload);
    if (created) {
      yield put(addCard(created));
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to add card';
    yield put(setError(errorMessage));
  } finally {
    yield put(setStatus('idle'));
  }
}

function* toggleCardSaga(action: PayloadAction<string>): Generator<any, void, any> {
  const id = action.payload;
  try {
    yield put(setTogglingForId({ id, value: true }));
    yield put(setError(null));
    const updated = yield call(toggleFreeze, id);
    if (updated) {
      yield put(updateCard(updated));
    } else {
      throw new Error('Card not found');
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to toggle card';
    yield put(setError(errorMessage));
  } finally {
    yield put(setTogglingForId({ id, value: false }));
  }
}

export function* cardsSaga(): Generator<any, void, any> {
  yield takeEvery(CARDS_ACTIONS.INITIALIZE_CARDS, initializeCardsSaga);
  yield takeLeading(CARDS_ACTIONS.SYNC_CARDS, syncCardsSaga);
  yield takeEvery(CARDS_ACTIONS.ADD_CARD_REQUEST, addCardSaga);
  yield takeEvery(CARDS_ACTIONS.TOGGLE_CARD_REQUEST, toggleCardSaga);
}
