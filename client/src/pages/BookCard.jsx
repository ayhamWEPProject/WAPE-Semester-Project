import { Link } from 'react-router-dom';

export default function BookCard({ book, mine, onRemove }) {
  return (
    <article className="card">
      <span className="badge">{book.genre}</span>
      <h2>{book.title}</h2>
      <p>by {book.author} · {book.year}</p>
      {mine && (
        <>
          <Link to={`/edit/${book._id}`}>Edit</Link>{' '}
          <button onClick={() => onRemove(book._id)}>Delete</button>
        </>
      )}
    </article>
  );
}
