import BookCard from './BookCard.jsx';

function BookList({ books }) {
  if (books.length === 0) {
    return <p className="status-message">No books match your search. Try a different filter.</p>;
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookList;
