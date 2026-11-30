import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { errMsg } from '../api';

export const fetchPayments = createAsyncThunk('payments/fetch', async () => (await api.get('/payments')).data);
export const createOrder = createAsyncThunk('payments/order', async (billId, { rejectWithValue }) => {
  try { return (await api.post('/payments/order', { billId })).data; } catch (e) { return rejectWithValue(errMsg(e)); }
});
export const verifyPayment = createAsyncThunk('payments/verify', async (body, { rejectWithValue }) => {
  try { return (await api.post('/payments/verify', body)).data; } catch (e) { return rejectWithValue(errMsg(e)); }
});

const slice = createSlice({
  name: 'payments',
  initialState: { items: [] },
  reducers: {},
  extraReducers: (b) => { b.addCase(fetchPayments.fulfilled, (s, a) => { s.items = a.payload; }); },
});
export default slice.reducer;
