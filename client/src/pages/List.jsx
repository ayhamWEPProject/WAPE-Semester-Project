import { useEffect, useState } from 'react';
import api from '../api';
import BookCard from './BookCard';

export default function List({ user }) {
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('title');

  useEffect(() => {
    api.get('/books')
      .then(res => { setBooks(res.data); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);

  const remove = async id => {
    try {
      await api.delete(`/books/${id}`);
      setBooks(books.filter(b => b._id !== id));
      setMessage('Book deleted');
    } catch (err) {
      setMessage(err.response?.data.error ?? 'Could not delete');
    }
  };

  const shown = books
    .filter(b => b.title.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => sortBy === 'year' ? b.year - a.year : a.title.localeCompare(b.title));

  if (status === 'loading') return <p>Loading books...</p>;
  if (status === 'error') return <p className="error">Could not load the books</p>;

  return (
    <>
      <h1>Book Collection</h1>
      <div className="controls">
        <input placeholder="Search by title" value={search} onChange={e => setSearch(e.target.value)} />
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="title">Title (A-Z)</option>
          <option value="year">Newest first</option>
        </select>
      </div>
      {message && <p className="ok">{message}</p>}
      {shown.length === 0 && <p>No books found</p>}
      <div className="grid">
        {shown.map(b => (
          <BookCard key={b._id} book={b} mine={user?.id === b.owner} onRemove={remove} />
        ))}
      </div>
    </>
  );
}
