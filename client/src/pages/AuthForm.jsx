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
      return setError('كلمة السر 8 أحرف على الأقل');
    try {
      const res = await api.post(`/${mode}`, form);
      onLogin(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data.error ?? 'السيرفر مش شغّال');
    }
  };

  return (
    <form onSubmit={submit}>
      <h1>{mode === 'login' ? 'دخول' : 'حساب جديد'}</h1>
      <label>الاسم <input name="username" value={form.username} onChange={change} /></label>
      <label>كلمة السر <input name="password" type="password" value={form.password} onChange={change} /></label>
      <button>{mode === 'login' ? 'دخول' : 'سجّل'}</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
