import { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import api from './api';
import List from './pages/List';
import AuthForm from './pages/AuthForm';
import VulnForm from './pages/VulnForm';
import Lab from './pages/Lab';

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
        <Link to="/">الثغرات</Link>
        <Link to="/lab">المختبر</Link>
        <Link to="/about">عن المشروع</Link>
        {user && <Link to="/new">إضافة</Link>}
        {user
          ? <button onClick={logout}>خروج ({user.username})</button>
          : <><Link to="/login">دخول</Link><Link to="/register">حساب جديد</Link></>}
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<List user={user} />} />
          <Route path="/login" element={<AuthForm mode="login" onLogin={setUser} />} />
          <Route path="/register" element={<AuthForm mode="register" onLogin={setUser} />} />
          <Route path="/new" element={<VulnForm />} />
          <Route path="/edit/:id" element={<VulnForm />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </>
  );
}

function About() {
  return (
    <>
      <h1>عن المشروع</h1>
      <p>موقع بيشرح أشهر ثغرات الويب، وكيف حمينا موقعنا منها.</p>
      <p>الفريق: اكتب الأسماء هون</p>
    </>
  );
}
