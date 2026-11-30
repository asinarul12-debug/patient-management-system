import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatient } from '../slices/patientsSlice';
import { fetchBills } from '../slices/billsSlice';

export default function PatientDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const bills = useSelector((s) => s.bills.items).filter((b) => String(b.patient?.id) === id);
  const [p, setP] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    dispatch(fetchPatient(id)).unwrap().then(setP).catch(() => setErr('Patient not found.'));
    dispatch(fetchBills());
  }, [dispatch, id]);

  if (err) return <p className="err">{err}</p>;
  if (!p) return <p className="muted">Loading...</p>;

  const rows = [['Patient ID', p.id], ['Name', p.name], ['Age', p.age], ['Gender', p.gender], ['Phone', p.phone], ['Blood group', p.bloodGroup], ['Status', p.status], ['Diagnosis', p.diagnosis || '-'], ['Added on', new Date(p.createdAt).toLocaleString('en-IN')]];
  return (
    <>
      <div className="row between"><h2>Patient details</h2><Link className="btn ghost" to="/patients">Back</Link></div>
      <div className="card"><table><tbody>{rows.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table></div>
      <div className="row"><Link className="btn" to={`/patients/${p.id}/edit`}>Edit patient</Link></div>
      <h3>Bills</h3>
      <div className="card tw"><table>
        <thead><tr><th>Bill</th><th>Description</th><th>Amount</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {bills.map((b) => <tr key={b.id}><td>#{b.id}</td><td>{b.description}</td><td>₹{b.amount}</td><td><span className={`badge ${b.status}`}>{b.status}</span></td><td><Link className="btn ghost sm" to={`/billing/${b.id}`}>View</Link></td></tr>)}
          {!bills.length && <tr><td colSpan="5" className="muted">No bills for this patient.</td></tr>}
        </tbody>
      </table></div>
    </>
  );
}
