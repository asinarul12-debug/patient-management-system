import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { errMsg } from '../api';

export const login = createAsyncThunk('auth/login', async (creds, { rejectWithValue }) => {
  try { return (await api.post('/auth/login', creds)).data; }
  catch (e) { return rejectWithValue(e.response?.status === 401 ? 'Invalid email or password' : errMsg(e)); }
});

const slice = createSlice({
  name: 'auth',
  initialState: { token: localStorage.getItem('token'), user: JSON.parse(localStorage.getItem('user') || 'null'), loading: false, error: null },
  reducers: {
    logout(state) {
      state.token = null; state.user = null; state.error = null;
      localStorage.removeItem('token'); localStorage.removeItem('user');
    },
  },
  extraReducers: (b) => {
    b.addCase(login.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(login.fulfilled, (s, a) => {
       s.loading = false; s.token = a.payload.token; s.user = a.payload.user;
       localStorage.setItem('token', a.payload.token); localStorage.setItem('user', JSON.stringify(a.payload.user));
     })
     .addCase(login.rejected, (s, a) => { s.loading = false; s.error = a.payload; });
  },
});
export const { logout } = slice.actions;
export default slice.reducer;
