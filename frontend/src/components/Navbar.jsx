import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, CheckSquare, Shield } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <CheckSquare size={24} />
          <span>TaskFlow</span>
        </Link>

        <div className="navbar-right">
          {isAuthenticated ? (
            <>
              <div className="navbar-user">
                {user?.role === 'admin' && (
                  <span className="badge badge-admin">
                    <Shield size={14} />
                    Admin
                  </span>
                )}
                <span className="navbar-user-name">{user?.name}</span>
              </div>
              <button className="btn btn-ghost" onClick={handleLogout}>
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <div className="navbar-auth-links">
              <Link to="/login" className="btn btn-ghost">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
