import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useMovieStore } from '../store/useMovieStore';

export function Navbar() {
  const isLoggedIn = useMovieStore((state) => state.isLoggedIn);
  const username = useMovieStore((state) => state.username);
  const logout = useMovieStore((state) => state.logout);
  const navigate = useNavigate();

  // Log the user out and send them back to the home page
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Main navigation">
        <Link to="/" className="navbar-brand">
          XiaoBeiQi's Watchlist
        </Link>

        <div className="navbar-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Home
          </NavLink>

          <NavLink
            to="/add"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Add Movie
          </NavLink>

          {isLoggedIn ? (
            <div className="nav-user">
              <span>Welcome, {username}</span>
              <button type="button" className="btn btn-outline" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}