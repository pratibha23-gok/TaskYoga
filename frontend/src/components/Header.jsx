import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout, isAdmin } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <header className="bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg">
      <div className="container py-4 flex justify-between items-center">
        <div>
          <Link to="/" className="text-2xl font-bold hover:opacity-90">
            🧘 Ekam Everyday
          </Link>
          <p className="text-sm opacity-90">Daily Yoga Practice</p>
        </div>

        <nav className="flex gap-4 items-center">
          {isAdmin && (
            <Link to="/admin/add-sequence" className="hover:opacity-90 transition bg-white text-purple-600 px-3 py-1 rounded-lg font-semibold">
              Admin
            </Link>
          )}

          {user ? (
            <div className="flex gap-4 items-center">
              <span className="text-sm">👤 {user.name}</span>
              <button
                onClick={handleLogout}
                className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
                Login
              </Link>
              <Link to="/register" className="border-2 border-white px-4 py-2 rounded-lg hover:bg-white hover:text-purple-600 transition">
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
