import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatients } from '../slices/patientsSlice';
import { createBill } from '../slices/billsSlice';

export default function BillForm() {
  const dispatch = useDispatch();
  const nav = useNavigate();
  const patients = useSelector((s) => s.patients.items);
  const [form, setForm] = useState({ patientId: '', description: '', amount: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => { dispatch(fetchPatients()); }, [dispatch]);

  const submit = (e) => {
    e.preventDefault();
    if (!form.patientId || !form.description.trim() || Number(form.amount) < 1) { setMsg('Select a patient, add a description and an amount of at least ₹1.'); return; }
    setMsg('');
    dispatch(createBill({ patientId: Number(form.patientId), description: form.description, amount: Number(form.amount) }))
      .unwrap().then((b) => nav(`/billing/${b.id}`)).catch((err) => setMsg(err));
  };

  return (
    <>
      <h2>Create bill</h2>
      <form className="card grid" onSubmit={submit} noValidate>
        <label>Patient
          <select value={form.patientId} onChange={(e) => setForm({ ...form, patientId: e.target.value })}>
            <option value="">Select patient</option>
            {patients.map((p) => <option key={p.id} value={p.id}>{p.id} - {p.name}</option>)}
          </select>
        </label>
        <label>Description<input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
        <label>Amount (₹)<input type="number" min="1" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></label>
        {msg && <p className="err wide">{msg}</p>}
        <div className="wide row"><button>Create bill</button><Link className="btn ghost" to="/billing">Cancel</Link></div>
      </form>
    </>
  );
}
