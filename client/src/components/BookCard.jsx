function BookCard({ book }) {
  return (
    <article className="book-card">
      <span className="badge">{book.genre}</span>
      <h3 className="book-title">{book.title}</h3>
      <p className="book-author">by {book.author}</p>
      <dl className="book-meta">
        <div>
          <dt>Year</dt>
          <dd>{book.year}</dd>
        </div>
        <div>
          <dt>Pages</dt>
          <dd>{book.pages}</dd>
        </div>
        <div>
          <dt>Rating</dt>
          <dd>⭐ {book.rating.toFixed(1)}</dd>
        </div>
      </dl>
    </article>
  );
}

export default BookCard;
