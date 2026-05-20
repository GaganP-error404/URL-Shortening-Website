import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink text-lg font-black text-white">LP</span>
          <span className="text-lg font-black text-ink">LinkPilot</span>
        </Link>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className="hidden text-sm font-semibold text-steel hover:text-mint sm:block">
                Dashboard
              </NavLink>
              <span className="hidden max-w-[180px] truncate text-sm text-steel md:inline">{user?.name}</span>
              <button onClick={handleLogout} className="btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="text-sm font-semibold text-steel hover:text-mint">
                Login
              </NavLink>
              <Link to="/register" className="btn-primary py-2.5">
                Create account
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
