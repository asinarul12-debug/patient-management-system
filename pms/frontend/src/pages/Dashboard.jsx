import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatients } from '../slices/patientsSlice';
import { fetchBills } from '../slices/billsSlice';

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export default function Dashboard() {
  const dispatch = useDispatch();
  const patients = useSelector((s) => s.patients.items);
  const bills = useSelector((s) => s.bills.items);

  useEffect(() => { dispatch(fetchPatients()); dispatch(fetchBills()); }, [dispatch]);

  const sum = (st) => bills.filter((b) => b.status === st).reduce((t, b) => t + b.amount, 0);
  const stats = [
    ['Total patients', patients.length],
    ['Total bills', bills.length],
    ['Total paid amount', inr(sum('paid'))],
    ['Total pending amount', inr(sum('pending'))],
  ];

  return (
    <>
      <h2>Dashboard</h2>
      <div className="stats">{stats.map(([l, v]) => <div className="card" key={l}><b>{v}</b><span className="muted">{l}</span></div>)}</div>
      <div className="row" style={{ marginBottom: 16 }}>
        <Link className="btn" to="/patients">Patient Management</Link>
        <Link className="btn" to="/billing">Billing</Link>
      </div>
      <h3>Recently added patients</h3>
      <div className="card tw">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Phone</th><th>Added on</th></tr></thead>
          <tbody>
            {patients.slice(0, 5).map((p) => (
              <tr key={p.id}><td>{p.id}</td><td><Link to={`/patients/${p.id}`}>{p.name}</Link></td><td>{p.phone}</td><td>{new Date(p.createdAt).toLocaleDateString('en-IN')}</td></tr>
            ))}
            {!patients.length && <tr><td colSpan="4" className="muted">No patients yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
