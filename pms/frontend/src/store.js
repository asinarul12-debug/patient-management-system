import { configureStore } from '@reduxjs/toolkit';
import auth from './slices/authSlice';
import patients from './slices/patientsSlice';
import bills from './slices/billsSlice';
import payments from './slices/paymentsSlice';

export default configureStore({ reducer: { auth, patients, bills, payments } });
