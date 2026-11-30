import { useEffect, useMemo, useState } from 'react';
import FilterBar from '../components/FilterBar.jsx';
import BookList from '../components/BookList.jsx';
import mockBooks from '../data/books.js';

const DEFAULT_SORT = 'title-asc';

// Compare functions used by Array.prototype.sort()
const sorters = {
  'title-asc': (a, b) => a.title.localeCompare(b.title),
  'title-desc': (a, b) => b.title.localeCompare(a.title),
  'year-desc': (a, b) => b.year - a.year,
  'year-asc': (a, b) => a.year - b.year,
  'rating-desc': (a, b) => b.rating - a.rating,
  'pages-asc': (a, b) => a.pages - b.pages,
};

function HomePage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [sortBy, setSortBy] = useState(DEFAULT_SORT);

  // Load the mock records into React state (Milestone 2 will fetch from the API here).
  useEffect(() => {
    setBooks(mockBooks);
    setLoading(false);
  }, []);

  // Unique list of genres for the category filter
  const genres = useMemo(() => [...new Set(books.map((b) => b.genre))].sort(), [books]);

  // Search, genre filter and sort are applied together on the same result set
  const visibleBooks = useMemo(() => {
    const term = search.trim().toLowerCase();

    return books
      .filter((book) => genre === 'All' || book.genre === genre)
      .filter(
        (book) =>
          term === '' ||
          book.title.toLowerCase().includes(term) ||
          book.author.toLowerCase().includes(term)
      )
      .sort(sorters[sortBy]); // filter() returns a new array, so sorting does not mutate state
  }, [books, search, genre, sortBy]);

  const handleReset = () => {
    setSearch('');
    setGenre('All');
    setSortBy(DEFAULT_SORT);
  };

  return (
    <>
      <section className="page-intro">
        <h1>Book Collection</h1>
        <p>Browse, search and sort our collection of books.</p>
      </section>

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        genre={genre}
        onGenreChange={setGenre}
        genres={genres}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onReset={handleReset}
      />

      {loading ? (
        <p className="status-message">Loading books...</p>
      ) : (
        <>
          <p className="result-count">
            Showing {visibleBooks.length} of {books.length} books
          </p>
          <BookList books={visibleBooks} />
        </>
      )}
    </>
  );
}

export default HomePage;
