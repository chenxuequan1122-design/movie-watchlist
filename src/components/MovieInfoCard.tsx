import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';

interface MovieInfoCardProps {
  movie: Movie;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
  isLoggedIn: boolean;
}

export function MovieInfoCard({
  movie,
  onToggleStatus,
  onDelete,
  isLoggedIn,
}: MovieInfoCardProps) {
  const isWatched = movie.status === 'watched';

  return (
    <article className="movie-card">
      <div className="movie-card-header">
        <span className={`status-badge ${isWatched ? 'status-watched' : 'status-to-watch'}`}>
          {isWatched ? 'Watched' : 'To Watch'}
        </span>
        <span className="movie-rating">★ {movie.rating.toFixed(1)}</span>
      </div>

      <h2 className="movie-card-title">
        <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
      </h2>

      <p className="movie-card-meta">
        {movie.director} · {movie.year} · {movie.genre} · {movie.runtime} min
      </p>

      <p className="movie-card-synopsis">
        {movie.synopsis.length > 100
          ? `${movie.synopsis.slice(0, 100)}...`
          : movie.synopsis}
      </p>

      <div className="movie-card-actions">
        <Link to={`/movies/${movie.id}`} className="btn btn-outline">
          View Details
        </Link>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onToggleStatus(movie.id)}
        >
          {isWatched ? 'To Watch' : 'Watched'}
        </button>

        {isLoggedIn && (
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              if (window.confirm(`Delete "${movie.title}" from your watchlist?`)) {
                onDelete(movie.id);
              }
            }}
          >
            Delete
          </button>
        )}
      </div>
    </article>
  );
}