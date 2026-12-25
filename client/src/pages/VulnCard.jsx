import { Link } from 'react-router-dom';

export default function VulnCard({ vuln, mine, onRemove }) {
  return (
    <article className="card">
      <h2>{vuln.title}</h2>
      <p>{vuln.type} · {vuln.part} · الخطورة {vuln.severity}/5</p>
      <p>{vuln.description}</p>
      <p><b>الحماية:</b> {vuln.fix}</p>
      {mine && (
        <>
          <Link to={`/edit/${vuln._id}`}>تعديل</Link>{' '}
          <button onClick={() => onRemove(vuln._id)}>حذف</button>
        </>
      )}
    </article>
  );
}
