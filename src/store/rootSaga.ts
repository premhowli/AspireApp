import { all, fork } from 'redux-saga/effects';
import { cardsSaga } from '../sagas/cardsSaga';

// Root saga that combines all sagas
export default function* rootSaga() {
  yield all([
    fork(cardsSaga),
    // Add more sagas here as needed
  ]);
}
