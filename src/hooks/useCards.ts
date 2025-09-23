import {
  selectActiveCard,
  selectActiveCardId,
  selectCards,
  selectIsTogglingForActive,
  selectStatus,
} from '@/src/store/selectors/cards';
import { useCallback, useEffect } from 'react';
import {
  addCardRequest,
  initializeCards,
  syncCardsRequest,
  toggleCardRequest
} from '../sagas/cardsSaga';
import { setActiveCardId, toggleNumberVisibility } from '../store/slices/uiSlice';
import { useAppDispatch, useAppSelector } from './index';

export const useCards = () => {
  const dispatch = useAppDispatch();
  const cards = useAppSelector(selectCards);
  const status = useAppSelector(selectStatus);
  const isToggling = useAppSelector(selectIsTogglingForActive);
  const activeCardId = useAppSelector(selectActiveCardId);
  const activeCard = useAppSelector(selectActiveCard);

  const lastSync = useAppSelector(state => state.cards.lastSync);
  const error = useAppSelector(state => state.cards.error);
  const isInitialized = useAppSelector(state => state.ui.isInitialized);
  const isNumberHidden = useAppSelector(state => state.ui.isNumberHidden);

  useEffect(() => {
    if (!isInitialized) {
      dispatch(initializeCards());
    }
  }, [dispatch, isInitialized]);

  const sync = useCallback(() => {
    dispatch(syncCardsRequest());
  }, [dispatch]);

  const add = useCallback((holderName: string) => {
    dispatch(addCardRequest(holderName));
  }, [dispatch]);

  const toggle = useCallback((cardId: string) => {
    dispatch(toggleCardRequest(cardId));
  }, [dispatch]);

  const setActiveCard = useCallback((cardId: string | null) => {
    dispatch(setActiveCardId(cardId));
  }, [dispatch]);

  const toggleNumberVisibilityHandler = useCallback(() => {
    dispatch(toggleNumberVisibility());
  }, [dispatch]);

  const isSyncing = status === 'syncing';
  const isAdding = status === 'adding';

  return {
    cards,
    status,
    isSyncing,
    isAdding,
    isToggling,
    lastSync,
    error,
    isInitialized,
    activeCardId,
    activeCard,
    isNumberHidden,
    sync,
    add,
    toggle,
    setActiveCard,
    toggleNumberVisibility: toggleNumberVisibilityHandler,
  };
};
