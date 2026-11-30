import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { errMsg } from '../api';

export const fetchPatients = createAsyncThunk('patients/fetch', async (q = '') => (await api.get('/patients', { params: { q } })).data);
export const fetchPatient = createAsyncThunk('patients/fetchOne', async (id) => (await api.get(`/patients/${id}`)).data);
export const savePatient = createAsyncThunk('patients/save', async (p, { rejectWithValue }) => {
  try {
    const { id, ...body } = p;
    return (id ? await api.patch(`/patients/${id}`, body) : await api.post('/patients', body)).data;
  } catch (e) { return rejectWithValue(errMsg(e)); }
});
export const removePatient = createAsyncThunk('patients/remove', async (id) => { await api.delete(`/patients/${id}`); return id; });

const slice = createSlice({
  name: 'patients',
  initialState: { items: [], loading: false, error: null },
  reducers: { clearError(s) { s.error = null; } },
  extraReducers: (b) => {
    b.addCase(fetchPatients.pending, (s) => { s.loading = true; })
     .addCase(fetchPatients.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
     .addCase(fetchPatients.rejected, (s) => { s.loading = false; })
     .addCase(savePatient.fulfilled, (s) => { s.error = null; })
     .addCase(savePatient.rejected, (s, a) => { s.error = a.payload; })
     .addCase(removePatient.fulfilled, (s, a) => { s.items = s.items.filter((p) => p.id !== a.payload); });
  },
});
export const { clearError } = slice.actions;
export default slice.reducer;
