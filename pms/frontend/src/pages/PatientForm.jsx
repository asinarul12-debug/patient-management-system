import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearError, fetchPatient, savePatient } from '../slices/patientsSlice';

const empty = { name: '', age: '', gender: 'Male', phone: '', bloodGroup: 'O+', diagnosis: '', status: 'Outpatient' };

export default function PatientForm() {
  const { id } = useParams(); // present when editing
  const dispatch = useDispatch();
  const nav = useNavigate();
  const apiError = useSelector((s) => s.patients.error);
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    dispatch(clearError());
    if (id) dispatch(fetchPatient(id)).unwrap().then((p) => setForm({ ...p, diagnosis: p.diagnosis || '' })).catch(() => setMsg('Patient not found.'));
  }, [dispatch, id]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.age === '' || !form.phone.trim()) { setMsg('Name, age and phone are required.'); return; }
    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone)) { setMsg('Enter a valid phone number.'); return; }
    setMsg('');
    const { createdAt, ...body } = form;
    dispatch(savePatient({ ...body, age: Number(form.age) })).unwrap().then(() => nav('/patients')).catch(() => {});
  };

  return (
    <>
      <h2>{id ? 'Edit patient' : 'Add patient'}</h2>
      <form className="card grid" onSubmit={submit} noValidate>
        <label>Name<input value={form.name} onChange={set('name')} /></label>
        <label>Age<input type="number" value={form.age} onChange={set('age')} /></label>
        <label>Gender<select value={form.gender} onChange={set('gender')}><option>Male</option><option>Female</option><option>Other</option></select></label>
        <label>Phone<input value={form.phone} onChange={set('phone')} /></label>
        <label>Blood group<select value={form.bloodGroup} onChange={set('bloodGroup')}>{['A+','A-','B+','B-','O+','O-','AB+','AB-'].map((b) => <option key={b}>{b}</option>)}</select></label>
        <label>Status<select value={form.status} onChange={set('status')}><option>Outpatient</option><option>Admitted</option><option>Critical</option><option>Discharged</option></select></label>
        <label className="wide">Diagnosis<input value={form.diagnosis} onChange={set('diagnosis')} /></label>
        {(msg || apiError) && <p className="err wide">{msg || apiError}</p>}
        <div className="wide row"><button>{id ? 'Update patient' : 'Save patient'}</button><Link className="btn ghost" to="/patients">Cancel</Link></div>
      </form>
    </>
  );
}
