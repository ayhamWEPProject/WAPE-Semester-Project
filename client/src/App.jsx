import { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import api from './api';
import List from './pages/List';
import AuthForm from './pages/AuthForm';
import BookForm from './pages/BookForm';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get('/me').then(res => setUser(res.data)).catch(() => setUser(null));
  }, []);

  const logout = async () => {
    await api.post('/logout');
    setUser(null);
  };

  return (
    <>
      <nav>
        <Link to="/" className="brand">BookShelf</Link>
        <Link to="/">Books</Link>
        <Link to="/about">About</Link>
        {user && <Link to="/new">Add book</Link>}
        {user
          ? <button onClick={logout}>Logout ({user.username})</button>
          : <><Link to="/login">Login</Link><Link to="/register">Register</Link></>}
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<List user={user} />} />
          <Route path="/login" element={<AuthForm mode="login" onLogin={setUser} />} />
          <Route path="/register" element={<AuthForm mode="register" onLogin={setUser} />} />
          <Route path="/new" element={<BookForm />} />
          <Route path="/edit/:id" element={<BookForm />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </>
  );
}

function About() {
  return (
    <>
      <h1>About BookShelf</h1>
      <p>A small app to share books: everyone can browse, and logged-in users can add, edit and delete their own books.</p>
      <p>Team: Ayham Alazzam (2433066), Khaled Tahseen (2232240)</p>
    </>
  );
}
