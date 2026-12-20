import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import { auth, data } from '../features/slices';
import root from '../features/sagas';
const saga = createSagaMiddleware();
export const store = configureStore({ reducer: { auth: auth.reducer, data: data.reducer }, middleware: d => d({ thunk: false }).concat(saga) });
saga.run(root);
