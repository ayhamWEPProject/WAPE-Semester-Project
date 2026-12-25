import { useEffect, useState } from 'react';
import api from '../api';
import VulnCard from './VulnCard';

export default function List({ user }) {
  const [vulns, setVulns] = useState([]);
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');
  const [part, setPart] = useState('all');
  const [sortBy, setSortBy] = useState('severity');

  useEffect(() => {
    api.get('/vulns')
      .then(res => { setVulns(res.data); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);

  const remove = async id => {
    try {
      await api.delete(`/vulns/${id}`);
      setVulns(vulns.filter(v => v._id !== id));
      setMessage('انحذفت');
    } catch (err) {
      setMessage(err.response?.data.error ?? 'ما انحذفت');
    }
  };

  const shown = vulns
    .filter(v => part === 'all' || v.part === part)
    .sort((a, b) => sortBy === 'severity' ? b.severity - a.severity : a.title.localeCompare(b.title));

  if (status === 'loading') return <p>جاري التحميل...</p>;
  if (status === 'error') return <p className="error">ما قدرنا نجيب الثغرات</p>;

  return (
    <>
      <h1>أشهر ثغرات الويب</h1>
      <div className="controls">
        <label>الجزء{' '}
          <select value={part} onChange={e => setPart(e.target.value)}>
            <option value="all">الكل</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
          </select>
        </label>
        <label>الترتيب{' '}
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="severity">الأخطر أول</option>
            <option value="title">الاسم</option>
          </select>
        </label>
      </div>
      {message && <p className="ok">{message}</p>}
      {shown.length === 0 && <p>ما في ثغرات</p>}
      <div className="list">
        {shown.map(v => (
          <VulnCard key={v._id} vuln={v} mine={user?.id === v.owner} onRemove={remove} />
        ))}
      </div>
    </>
  );
}
