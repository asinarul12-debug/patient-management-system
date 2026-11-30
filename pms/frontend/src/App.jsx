import { Navigate, NavLink, Outlet, Route, Routes, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from './slices/authSlice';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Billing from './pages/Billing';
import PatientForm from './pages/PatientForm';
import PatientDetails from './pages/PatientDetails';
import BillForm from './pages/BillForm';
import BillDetails from './pages/BillDetails';

function Protected() {
  const { token, user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const nav = useNavigate();
  if (!token) return <Navigate to="/login" replace />;
  return (
    <>
      <header>
        <b>Patient Management System</b>
        <nav>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/patients">Patients</NavLink>
          <NavLink to="/billing">Billing</NavLink>
        </nav>
        <span className="muted">{user?.email}</span>
        <button className="ghost" onClick={() => { dispatch(logout()); nav('/login'); }}>Log out</button>
      </header>
      <main><Outlet /></main>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Protected />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/patients/new" element={<PatientForm />} />
        <Route path="/patients/:id" element={<PatientDetails />} />
        <Route path="/patients/:id/edit" element={<PatientForm />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/billing/new" element={<BillForm />} />
        <Route path="/billing/:id" element={<BillDetails />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
