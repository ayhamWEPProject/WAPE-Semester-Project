// Controls for search, genre filter and sorting.
// It does not own any state: values and change handlers come from the parent via props.
function FilterBar({ search, onSearchChange, genre, onGenreChange, genres, sortBy, onSortChange, onReset }) {
  return (
    <section className="filter-bar" aria-label="Filter and sort books">
      <div className="field">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="text"
          placeholder="Title or author..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="genre">Genre</label>
        <select id="genre" value={genre} onChange={(e) => onGenreChange(e.target.value)}>
          <option value="All">All genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="sort">Sort by</label>
        <select id="sort" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="title-asc">Title (A–Z)</option>
          <option value="title-desc">Title (Z–A)</option>
          <option value="year-desc">Year (newest first)</option>
          <option value="year-asc">Year (oldest first)</option>
          <option value="rating-desc">Rating (highest first)</option>
          <option value="pages-asc">Pages (shortest first)</option>
        </select>
      </div>

      <button type="button" className="btn btn-secondary" onClick={onReset}>
        Reset
      </button>
    </section>
  );
}

export default FilterBar;
