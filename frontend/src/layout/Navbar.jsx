import React from 'react';
import { Link, NavLink } from 'react-router-dom';
// --- FIX: Import from the new AuthContext.jsx file ---
import { useAuth } from '../contexts/AuthContext.jsx';
import { LogIn, UserPlus, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, isSeller, logout } = useAuth();

  // Define our Mint & Charcoal color palette
  const colors = {
    charcoalDarkest: '#1f2937',
    charcoalDark: '#374151',
    charcoalMedium: '#6b7280',
    charcoalLight: '#e5e7eb',
    charcoalLighter: '#f3f4f6',
    mintMedium: '#059669',
    mintDark: '#047857',
    white: '#ffffff'
  };

  return (
    <>
      <style>{`
        .navbar {
          background-color: ${colors.white};
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          position: sticky;
          top: 0;
          z-index: 50;
          border-bottom: 1px solid ${colors.charcoalLight};
        }
        .navbar-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 1rem 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .navbar-logo {
          font-size: 1.5rem; /* 24px */
          font-weight: 700;
          color: ${colors.mintMedium};
          text-decoration: none;
        }
        .navbar-links {
          display: none; /* Hidden on mobile */
          align-items: center;
          gap: 1.5rem; /* 24px */
        }
        .nav-link {
          font-weight: 500;
          color: ${colors.charcoalDark};
          text-decoration: none;
          transition: color 0.2s ease-in-out;
        }
        .nav-link:hover {
          color: ${colors.mintMedium};
        }
        .nav-link.active {
          color: ${colors.mintMedium};
        }
        .navbar-auth {
          display: flex;
          align-items: center;
          gap: 0.75rem; /* 12px */
        }
        .navbar-welcome {
          color: ${colors.charcoalDark};
          display: none; /* Hidden on mobile */
        }
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.625rem 1rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: 500;
          font-size: 0.875rem;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.2s ease-in-out;
        }
        .btn-primary {
          background-color: ${colors.mintMedium};
          color: ${colors.white};
        }
        .btn-primary:hover {
          background-color: ${colors.mintDark};
        }
        .btn-secondary {
          background-color: ${colors.charcoalLighter};
          color: ${colors.charcoalDarkest};
        }
        .btn-secondary:hover {
          background-color: ${colors.charcoalLight};
        }
        
        .btn-hide-mobile {
          display: none;
        }

        /* Responsive */
        @media (min-width: 768px) { /* md: */
          .navbar-links {
            display: flex;
          }
          .navbar-welcome {
            display: block;
          }
          .btn-hide-mobile {
            display: inline-flex;
          }
           .navbar-container {
             padding: 1rem 2rem;
           }
        }
      `}</style>
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            RealEstate
          </Link>

          <div className="navbar-links">
            {/* NavLink now uses a function to set the class */}
            <NavLink to="/" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")} end>
              Home
            </NavLink>
            <NavLink to="/properties" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
              Properties
            </NavLink>
            {isSeller && (
              <NavLink to="/dashboard" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                Dashboard
              </NavLink>
            )}
          </div>

          <div className="navbar-auth">
            {user ? (
              <>
                <span className="navbar-welcome">Welcome, {user.name}!</span>
                <button onClick={logout} className="btn btn-secondary">
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary">
                  <LogIn size={16} />
                  <span>Login</span>
                </Link>
                <Link to="/register" className="btn btn-primary btn-hide-mobile">
                  <UserPlus size={16} />
                  <span>Register</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

