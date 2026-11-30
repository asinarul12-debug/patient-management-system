import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatients, removePatient } from '../slices/patientsSlice';

export default function Patients() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.patients.items);
  const [q, setQ] = useState('');
  const [toDelete, setToDelete] = useState(null); // patient awaiting confirmation

  useEffect(() => { dispatch(fetchPatients(q)); }, [dispatch, q]);

  return (
    <>
      <div className="row between"><h2>Patients</h2><Link className="btn" to="/patients/new">Add patient</Link></div>
      <input className="search" placeholder="Search by name or phone" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="card tw">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Age/Sex</th><th>Phone</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td><td>{p.name}</td><td>{p.age}/{p.gender}</td><td>{p.phone}</td><td><span className="badge">{p.status}</span></td>
                <td className="nowrap">
                  <Link className="btn ghost sm" to={`/patients/${p.id}`}>View</Link>{' '}
                  <Link className="btn ghost sm" to={`/patients/${p.id}/edit`}>Edit</Link>{' '}
                  <button className="del sm" onClick={() => setToDelete(p)}>Delete</button>
                </td>
              </tr>
            ))}
            {!items.length && <tr><td colSpan="6" className="muted">No patients found.</td></tr>}
          </tbody>
        </table>
      </div>

      {toDelete && (
        <div className="overlay">
          <div className="card modal">
            <h3>Delete patient?</h3>
            <p>This will permanently delete <b>{toDelete.name}</b> and all of their bills and payments.</p>
            <div className="row">
              <button className="danger" onClick={() => { dispatch(removePatient(toDelete.id)); setToDelete(null); }}>Yes, delete</button>
              <button className="ghost" onClick={() => setToDelete(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
