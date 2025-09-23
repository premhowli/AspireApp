// Resolve saga middleware via CJS require to avoid Metro ESM default interop
 
import { configureStore } from '@reduxjs/toolkit';
import rootSaga from './rootSaga';
import { cardsSlice } from './slices/cardsSlice';
import { uiSlice } from './slices/uiSlice';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const sagaPkg = require('redux-saga');
const createSagaMiddleware = (sagaPkg && (sagaPkg.default || sagaPkg)) as typeof import('redux-saga');

const sagaMiddleware = (createSagaMiddleware as unknown as () => any)();

export const store = configureStore({
  reducer: {
    cards: cardsSlice.reducer,
    ui: uiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        ignoredPaths: ['payload'],
      },
    }).concat(sagaMiddleware),
  devTools: __DEV__ ? { name: 'AspireApp', trace: true } : false,
});

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;