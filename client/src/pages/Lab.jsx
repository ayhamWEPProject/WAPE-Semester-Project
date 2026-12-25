import { useState } from 'react';
import api from '../api';

// The code each part runs: [safe, vulnerable]
const code = {
  xss: ['<p>{text}</p>', '<div dangerouslySetInnerHTML={{ __html: text }} />'],
  login: [
    'LabUser.findOne({ username: String(username), password: String(password) })',
    'LabUser.findOne({ username, password })',
  ],
  secret: [
    "if (req.params.username !== req.session.labUser) return res.status(403)",
    '// no owner check: anyone can read any secret',
  ],
};

export default function Lab() {
  const [vulnerable, setVulnerable] = useState(false);
  const [text, setText] = useState('<img src="x" onerror="alert(\'XSS\')">');
  const [result, setResult] = useState('');
  const mode = vulnerable ? '?mode=vulnerable' : '';
  const show = part => code[part][vulnerable ? 1 : 0];

  const send = async request => {
    try {
      const res = await request;
      setResult(res.data.message);
    } catch (err) {
      setResult(`${err.response?.status}: ${err.response?.data.error}`);
    }
  };

  return (
    <>
      <h1>المختبر</h1>
      <button onClick={() => setVulnerable(!vulnerable)}>
        {vulnerable ? 'رجّع الصفحة آمنة' : 'خلّي الصفحة مصابة'}
      </button>
      <p className={vulnerable ? 'error' : 'ok'}>الوضع: {vulnerable ? 'مصاب' : 'آمن'}</p>
      {result && <p className="box">النتيجة: {result}</p>}

      <section className="box">
        <h2>1. XSS (Frontend)</h2>
        <pre>{show('xss')}</pre>
        <textarea value={text} onChange={e => setText(e.target.value)} />
        {vulnerable
          ? <div className="box" dangerouslySetInnerHTML={{ __html: text }} />
          : <p className="box">{text}</p>}
      </section>

      <section className="box">
        <h2>2. NoSQL Injection (Backend)</h2>
        <pre>{show('login')}</pre>
        <button onClick={() => send(api.post('/lab/login' + mode, { username: 'ali', password: 'ali123' }))}>
          دخول عادي كـ ali
        </button>{' '}
        <button onClick={() => send(api.post('/lab/login' + mode, { username: 'admin', password: { $ne: null } }))}>
          هجوم: admin بدون كلمة سر
        </button>
      </section>

      <section className="box">
        <h2>3. Broken Access Control (Backend)</h2>
        <pre>{show('secret')}</pre>
        <button onClick={() => send(api.get('/lab/secret/sara' + mode))}>اقرأ سر sara</button>
      </section>
    </>
  );
}
