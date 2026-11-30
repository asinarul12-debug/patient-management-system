import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import { login } from '../slices/authSlice';

export default function Login() {
  const dispatch = useDispatch();
  const nav = useNavigate();
  const { token, loading, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ email: '', password: '' });
  const [errs, setErrs] = useState({});

  if (token) return <Navigate to="/dashboard" replace />;

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    setErrs(e);
    return !Object.keys(e).length;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    dispatch(login(form)).unwrap().then(() => nav('/dashboard')).catch(() => {});
  };

  return (
    <form className="card login" onSubmit={submit} noValidate>
      <h2>Sign in</h2>
      <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
      {errs.email && <p className="err">{errs.email}</p>}
      <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
      {errs.password && <p className="err">{errs.password}</p>}
      {error && <p className="err">{error}</p>}
      <button disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
    </form>
  );
}
