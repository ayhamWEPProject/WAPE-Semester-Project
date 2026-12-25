import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

const empty = { title: '', type: 'XSS', part: 'frontend', severity: 3, description: '', fix: '' };

export default function VulnForm() {
  const { id } = useParams();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (id) api.get(`/vulns/${id}`).then(res => setForm(res.data));
  }, [id]);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    if (form.title.trim().length < 3) return setError('العنوان 3 أحرف على الأقل');
    try {
      if (id) await api.put(`/vulns/${id}`, form);
      else await api.post('/vulns', form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data.error ?? 'السيرفر مش شغّال');
    }
  };

  return (
    <form onSubmit={submit}>
      <h1>{id ? 'تعديل' : 'إضافة ثغرة'}</h1>
      <label>العنوان <input name="title" value={form.title} onChange={change} /></label>
      <label>النوع{' '}
        <select name="type" value={form.type} onChange={change}>
          <option>XSS</option>
          <option>Injection</option>
          <option>Access Control</option>
          <option>Other</option>
        </select>
      </label>
      <label>الجزء{' '}
        <select name="part" value={form.part} onChange={change}>
          <option>frontend</option>
          <option>backend</option>
        </select>
      </label>
      <label>الخطورة (1 إلى 5) <input name="severity" type="number" min="1" max="5" value={form.severity} onChange={change} /></label>
      <label>الوصف <textarea name="description" value={form.description} onChange={change} /></label>
      <label>الحماية <textarea name="fix" value={form.fix} onChange={change} /></label>
      <button>حفظ</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
