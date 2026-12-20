import { createSlice } from '@reduxjs/toolkit';
const saved = JSON.parse(localStorage.getItem('session') || 'null');
export const auth = createSlice({ name: 'auth', initialState: { session: saved },
  reducers: {
    googleLogin: () => {},
    signedIn: (s, a) => { s.session = a.payload; },
    logout: s => { s.session = null; }
  } });
export const data = createSlice({ name: 'data', initialState: { cache: {}, notice: null, busy: false },
  reducers: {
    load: () => {},
    send: s => { s.busy = true; },
    loaded: (s, a) => { s.cache[a.payload.url] = a.payload.value; },
    notify: (s, a) => { s.notice = a.payload; s.busy = false; }
  },
  extraReducers: b => b.addCase(auth.actions.logout, s => { s.cache = {}; }) });
