import { useEffect, useState } from 'react';
import { useMovieStore } from '../store/useMovieStore';
import { MovieInfoCard } from '../components/MovieInfoCard';
import type { MovieSortOption, WatchStatus } from '../types/movie';

export function HomePage() {
  const movies = useMovieStore((state) => state.movies);
  const isLoading = useMovieStore((state) => state.isLoading);
  const error = useMovieStore((state) => state.error);
  const isLoggedIn = useMovieStore((state) => state.isLoggedIn);
  const loadMovies = useMovieStore((state) => state.loadMovies);
  const toggleStatus = useMovieStore((state) => state.toggleStatus);
  const deleteMovie = useMovieStore((state) => state.deleteMovie);

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | WatchStatus>('all');
  const [sortBy, setSortBy] = useState<MovieSortOption>('title-asc');

  // Load initial movie list when the page first renders
  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  const watchedCount = movies.filter((movie) => movie.status === 'watched').length;
  const toWatchCount = movies.filter((movie) => movie.status === 'to-watch').length;

  // Filter movies by title, director, genre and watch status
  const filteredMovies = movies.filter((movie) => {
    const query = searchText.trim().toLowerCase();
    const matchesSearch =
      movie.title.toLowerCase().includes(query) ||
      movie.director.toLowerCase().includes(query) ||
      movie.genre.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === 'all' ? true : movie.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sort a copy of the filtered list so we do not mutate the store array
  const sortedMovies = [...filteredMovies].sort((a, b) => {
    if (sortBy === 'year-desc') {
      return b.year - a.year;
    }
    if (sortBy === 'rating-desc') {
      return b.rating - a.rating;
    }
    return a.title.localeCompare(b.title);
  });

  const handleResetFilters = () => {
    setSearchText('');
    setStatusFilter('all');
    setSortBy('title-asc');
  };

  if (isLoading) {
    return (
      <section className="status-message">
        <p>Loading movies...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="status-message error-message">
        <p>Could not load movies: {error}</p>
      </section>
    );
  }

  return (
    <section>
      <div className="page-header">
        <h1>XiaoBeiQi's Movie Collection</h1>
        <p className="page-subtitle">
          Showing {sortedMovies.length} of {movies.length} movies ({watchedCount} watched, {toWatchCount} to watch)
        </p>
      </div>

      {/* Search, filter and sort controls */}
      <div className="controls-bar">
        <input
          type="search"
          className="control-input"
          placeholder="Search by title, director or genre..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          aria-label="Search movies"
        />

        <select
          className="control-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | WatchStatus)}
          aria-label="Filter by watch status"
        >
          <option value="all">All Statuses</option>
          <option value="to-watch">To Watch</option>
          <option value="watched">Watched</option>
        </select>

        <select
          className="control-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as MovieSortOption)}
          aria-label="Sort movies"
        >
          <option value="title-asc">Title (A–Z)</option>
          <option value="year-desc">Year (Newest)</option>
          <option value="rating-desc">Rating (Highest)</option>
        </select>

        {(searchText || statusFilter !== 'all' || sortBy !== 'title-asc') && (
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleResetFilters}
          >
            Reset
          </button>
        )}
      </div>

      {sortedMovies.length === 0 ? (
        <div className="status-message">
          <p>No movies match your search or filter.</p>
          <button
            type="button"
            className="btn btn-outline"
            style={{ marginTop: '0.75rem' }}
            onClick={handleResetFilters}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="movie-grid">
          {sortedMovies.map((movie) => (
            <MovieInfoCard
              key={movie.id}
              movie={movie}
              onToggleStatus={toggleStatus}
              onDelete={deleteMovie}
              isLoggedIn={isLoggedIn}
            />
          ))}
        </div>
      )}
    </section>
  );
}