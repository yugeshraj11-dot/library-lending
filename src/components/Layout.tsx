import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Layout() {
  const token = useAuthStore((s) => s.token);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const skipToContent = () => document.getElementById('main')?.focus();

  return (
    <>
      <button type="button" className="skip-link" onClick={skipToContent}>
        Skip to content
      </button>
      <header>
        <nav aria-label="Main navigation" className="nav">
          <Link to="/" className="brand">Library</Link>
          {token && <NavLink to="/books">Books</NavLink>}
          {token ? (
            <button type="button" onClick={() => { logout(); navigate('/login'); }}>
              Logout
            </button>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </nav>
      </header>
      <main id="main" tabIndex={-1}><Outlet /></main>
      <footer><small>Demo app: changes are lost on page refresh.</small></footer>
    </>
  );
}