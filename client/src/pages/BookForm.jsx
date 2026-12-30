import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

const empty = { title: '', author: '', genre: '', year: '' };

export default function BookForm() {
  const { id } = useParams();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (id) api.get(`/books/${id}`).then(res => setForm(res.data));
  }, [id]);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    if (!form.title.trim() || !form.author.trim()) return setError('Title and author are required');
    try {
      if (id) await api.put(`/books/${id}`, form);
      else await api.post('/books', form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data.error ?? 'Server is not running');
    }
  };

  return (
    <form onSubmit={submit}>
      <h1>{id ? 'Edit book' : 'Add a book'}</h1>
      <label>Title <input name="title" value={form.title} onChange={change} /></label>
      <label>Author <input name="author" value={form.author} onChange={change} /></label>
      <label>Genre <input name="genre" value={form.genre} onChange={change} /></label>
      <label>Year <input name="year" type="number" value={form.year} onChange={change} /></label>
      <button>Save</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
