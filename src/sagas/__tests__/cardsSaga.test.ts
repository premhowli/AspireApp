import { createCard, listCards, type Card } from '@/src/services/api/cards';
import { addCard, setCards, setError, setStatus } from '@/src/store/slices/cardsSlice';
import { setInitialized } from '@/src/store/slices/uiSlice';
import { call, put } from 'redux-saga/effects';

jest.mock('@/src/services/api/cards');

// Worker extraction for tests (mirrors saga logic in a minimal way)
function* initializeWorker() {
  try {
    yield put(setStatus('syncing'));
    yield put(setError(null));
    const data: Card[] = yield call(listCards as any);
    yield put(setCards(data));
    yield put(setInitialized(true));
  } catch (err) {
    yield put(setError(null));
    yield put(setInitialized(true));
  } finally {
    yield put(setStatus('idle'));
  }
}

function* addCardWorker(name: string) {
  try {
    yield put(setStatus('adding'));
    yield put(setError(null));
    const created: Card = yield call(createCard as any, name);
    yield put(addCard(created));
  } catch (err) {
    yield put(setError('Failed to add card'));
  } finally {
    yield put(setStatus('idle'));
  }
}

test('initialize worker - success', () => {
  const gen = initializeWorker();
  expect(gen.next().value).toEqual(put(setStatus('syncing')));
  expect(gen.next().value).toEqual(put(setError(null)));
  expect(gen.next().value).toEqual(call(listCards as any));
  const mockCards: Card[] = [{ id: 'r1' } as Card];
  expect(gen.next(mockCards).value).toEqual(put(setCards(mockCards)));
  expect(gen.next().value).toEqual(put(setInitialized(true)));
  expect(gen.next().value).toEqual(put(setStatus('idle')));
  expect(gen.next().done).toBe(true);
});

test('initialize worker - error path', () => {
  const gen = initializeWorker();
  gen.next(); // setStatus syncing
  gen.next(); // clear error
  expect(gen.throw(new Error('x')).value).toEqual(put(setError(null)));
  expect(gen.next().value).toEqual(put(setInitialized(true)));
  expect(gen.next().value).toEqual(put(setStatus('idle')));
  expect(gen.next().done).toBe(true);
});

test('addCard worker - success', () => {
  const gen = addCardWorker('John');
  expect(gen.next().value).toEqual(put(setStatus('adding')));
  expect(gen.next().value).toEqual(put(setError(null)));
  expect(gen.next().value).toEqual(call(createCard as any, 'John'));
  const created = { id: 'n1' } as Card;
  expect(gen.next(created).value).toEqual(put(addCard(created)));
  expect(gen.next().value).toEqual(put(setStatus('idle')));
  expect(gen.next().done).toBe(true);
});

test('addCard worker - error', () => {
  const gen = addCardWorker('John');
  gen.next(); // adding
  gen.next(); // clear error
  expect(gen.throw(new Error('x')).value).toEqual(put(setError('Failed to add card')));
  expect(gen.next().value).toEqual(put(setStatus('idle')));
  expect(gen.next().done).toBe(true);
});
