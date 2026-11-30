import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { errMsg } from '../api';

export const fetchBills = createAsyncThunk('bills/fetch', async () => (await api.get('/bills')).data);
export const fetchBill = createAsyncThunk('bills/fetchOne', async (id) => (await api.get(`/bills/${id}`)).data);
export const createBill = createAsyncThunk('bills/create', async (body, { rejectWithValue }) => {
  try { return (await api.post('/bills', body)).data; } catch (e) { return rejectWithValue(errMsg(e)); }
});

const slice = createSlice({
  name: 'bills',
  initialState: { items: [], current: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchBills.fulfilled, (s, a) => { s.items = a.payload; })
     .addCase(fetchBill.fulfilled, (s, a) => { s.current = a.payload; });
  },
});
export default slice.reducer;
