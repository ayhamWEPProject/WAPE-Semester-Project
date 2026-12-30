import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function AuthForm({ mode, onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    if (mode === 'register' && form.password.length < 8)
      return setError('Password must be at least 8 characters');
    try {
      const res = await api.post(`/${mode}`, form);
      onLogin(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data.error ?? 'Server is not running');
    }
  };

  return (
    <form onSubmit={submit}>
      <h1>{mode === 'login' ? 'Login' : 'Create an account'}</h1>
      <label>Username <input name="username" value={form.username} onChange={change} /></label>
      <label>Password <input name="password" type="password" value={form.password} onChange={change} /></label>
      <button>{mode === 'login' ? 'Login' : 'Register'}</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
