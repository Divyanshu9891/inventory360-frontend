import { all, call, put, select, takeEvery, takeLeading } from 'redux-saga/effects';
import { api } from '../api/client';
import { auth, data } from './slices';
const { signedIn, logout } = auth.actions;
const { loaded, notify } = data.actions;
const getToken = s => s.auth.session?.token;

function* fail(e) {
  if (e.status === 401 && (yield select(getToken))) { localStorage.clear(); yield put(logout()); }
  yield put(notify({ error: true, text: e.message }));
}
function* google({ payload: { credential, role } }) {
  try {
    const session = yield call(api, '/api/auth/google', { method: 'POST', body: { credential } });
    if (session.role !== role) throw new Error(`This account is not a ${role}. Choose the right role.`);
    localStorage.setItem('session', JSON.stringify(session));
    yield put(signedIn(session));
    yield put(notify(null));
  } catch (e) { yield* fail(e); }
}
function* load({ payload: url }) {
  try {
    const value = yield call(api, url, { token: yield select(getToken) });
    yield put(loaded({ url, value }));
  } catch (e) { yield* fail(e); }
}
function* send({ payload: { url, method = 'POST', body, refresh = [], done } }) {
  try {
    const r = yield call(api, url, { method, body, token: yield select(getToken) });
    yield put(notify({ text: done || (r.placeAt ? `Place ${r.serialNo} at ${r.placeAt}` : 'Saved') }));
    for (const u of refresh) yield* load({ payload: u });
  } catch (e) { yield* fail(e); }
}
export default function* root() {
  yield all([
    takeLeading(auth.actions.googleLogin.type, google),
    takeEvery(data.actions.load.type, load), takeLeading(data.actions.send.type, send),
    takeEvery(logout.type, function* () { localStorage.clear(); window.google?.accounts.id.disableAutoSelect(); })
  ]);
}
