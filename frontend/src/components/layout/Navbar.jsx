import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-indigo-400 tracking-tight">
          ✍️ Saeed_Blog
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">
            Home
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" className="text-gray-400 hover:text-white transition-colors text-sm">
                Dashboard
              </Link>
              <Link to="/create" className="btn-primary text-sm py-1.5 px-3">
                + New Post
              </Link>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm">{user.username}</span>
                <button onClick={handleLogout} className="text-gray-500 hover:text-red-400 text-sm transition-colors">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-400 hover:text-white transition-colors text-sm">
                Login
              </Link>
              <Link to="/register" className="btn-primary text-sm py-1.5 px-3">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

