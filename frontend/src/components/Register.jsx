import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext.jsx'; // Path adjusted for relative import

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user', // user = buyer, seller = seller
  });

  const [loading, setLoading] = useState(false);
  const { register } = useAuth(); // This is now correctly imported

  const { name, email, password, role } = formData;

  const colors = {
    charcoalDarkest: '#1f2937',
    charcoalDark: '#374151',
    charcoalMedium: '#6b7280',
    charcoalLight: '#e5e7eb',
    charcoalLightest: '#f9fafb',
    mintDark: '#047857',
    mintMedium: '#059669',
    mintLight: 'rgba(167, 243, 208, 0.5)',
    white: '#ffffff',
  };

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      return toast.error('Please fill in all fields');
    }
    setLoading(true);
    
    // This is now the REAL API call from AuthContext.jsx
    await register(formData); 
    
    setLoading(false);
  };

  return (
    <>
      <style>{`
        /* === Full-screen Register Page (MODIFIED) === */
        .register-page {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100vh; /* CHANGED from min-height */
          width: 100vw; /* ADDED */
          background-color: ${colors.charcoalLightest};
          padding: 2rem 1rem;
          box-sizing: border-box; /* ADDED */
        }

        .register-container {
          width: 100%;
          max-width: 28rem;
          background-color: ${colors.white};
          padding: 2.5rem 2rem;
          border-radius: 1rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          border: 1px solid ${colors.charcoalLight};
        }

        .register-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .register-title {
          font-size: 2rem;
          font-weight: 800;
          color: ${colors.charcoalDarkest};
          margin-bottom: 0.5rem;
        }

        .register-subtitle {
          font-size: 1rem;
          color: ${colors.charcoalDark};
        }

        .register-subtitle-link {
          color: ${colors.mintMedium};
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .register-subtitle-link:hover {
          color: ${colors.mintDark};
        }

        /* === Form === */
        .register-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .register-input-wrapper {
          position: relative;
          width: 100%;
        }

        .register-input-icon {
          position: absolute;
          top: 50%;
          left: 0.85rem;
          transform: translateY(-50%);
          color: ${colors.charcoalMedium};
          pointer-events: none;
        }

        .register-input {
          width: 100%;
          padding: 0.9rem 1rem 0.9rem 2.8rem;
          border: 1px solid ${colors.charcoalLight};
          border-radius: 0.75rem;
          font-size: 1rem;
          color: ${colors.charcoalDarkest};
          background-color: ${colors.white};
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .register-input::placeholder {
          color: ${colors.charcoalMedium};
        }

        .register-input:focus {
          outline: none;
          border-color: ${colors.mintMedium};
          box-shadow: 0 0 0 3px ${colors.mintLight};
        }

        /* === Role Selection === */
        .role-selection-group {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 0.5rem;
        }

        .role-label-title {
          font-size: 0.9rem;
          font-weight: 500;
          color: ${colors.charcoalDark};
          text-align: left;
        }

        .role-options {
          display: flex;
          border: 1px solid ${colors.charcoalLight};
          border-radius: 0.75rem;
          overflow: hidden;
        }

        .role-option {
          flex: 1;
        }

        .role-input {
          display: none;
        }

        .role-label {
          display: block;
          padding: 0.75rem 1rem;
          text-align: center;
          font-weight: 500;
          color: ${colors.charcoalDark};
          background-color: ${colors.white};
          cursor: pointer;
          transition: all 0.2s ease;
          border-right: 1px solid ${colors.charcoalLight};
        }

        .role-option:last-child .role-label {
          border-right: none;
        }

        .role-input:checked + .role-label {
          background-color: ${colors.mintMedium};
          color: ${colors.white};
          box-shadow: 0 2px 4px ${colors.mintLight};
        }

        .role-label:hover {
          background-color: ${colors.charcoalLightest};
        }

        .role-input:checked + .role-label:hover {
          background-color: ${colors.mintDark};
        }

        /* === Button === */
        .register-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          width: 100%;
          padding: 0.9rem;
          background-color: ${colors.mintMedium};
          color: ${colors.white};
          border: none;
          border-radius: 0.75rem;
          font-weight: 600;
          font-size: 1.05rem;
          cursor: pointer;
          transition: background-color 0.2s, box-shadow 0.2s;
        }

        .register-button:hover {
          background-color: ${colors.mintDark};
          box-shadow: 0 4px 12px rgba(5, 150, 105, 0.3);
        }

        .register-button:focus {
          outline: none;
          box-shadow: 0 0 0 3px ${colors.mintLight};
        }

        .register-button:disabled {
          background-color: ${colors.mintLight};
          color: ${colors.mintDark};
          cursor: not-allowed;
          opacity: 0.7;
        }

        /* Responsive adjustments */
        @media (max-width: 480px) {
          .register-container {
            padding: 2rem 1.5rem;
          }
          .register-title {
            font-size: 1.75rem;
          }
          .register-input {
            padding: 0.9rem 1rem 0.9rem 2.5rem;
          }
          .register-input-icon {
            left: 0.75rem;
          }
        }
      `}</style>

      <div className="register-page">
        <div className="register-container">
          <div className="register-header">
            <h2 className="register-title">Create your account</h2>
            <p className="register-subtitle">
              Or{' '}
              <Link to="/login" className="register-subtitle-link">
                sign in to your existing account
              </Link>
            </p>
          </div>

          <form className="register-form" onSubmit={onSubmit}>
            {/* Name Field */}
            <div className="register-input-wrapper">
              <User className="register-input-icon" size={20} />
              <input
                id="name"
                name="name"
                type="text"
                required
                className="register-input"
                placeholder="Full Name"
                value={name}
                onChange={onChange}
              />
            </div>

            {/* Email Field */}
            <div className="register-input-wrapper">
              <Mail className="register-input-icon" size={20} />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="register-input"
                placeholder="Email address"
                value={email}
                onChange={onChange}
              />
            </div>

            {/* Password Field */}
            <div className="register-input-wrapper">
              <Lock className="register-input-icon" size={20} />
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                minLength="6"
                className="register-input"
                placeholder="Password (min. 6 characters)"
                value={password}
                onChange={onChange}
              />
            </div>

            {/* Role Selection */}
            <div className="role-selection-group">
              <label className="role-label-title">Register as:</label>
              <div className="role-options">
                <div className="role-option">
                  <input
                    type="radio"
                    id="role-buyer"
                    name="role"
                    value="user"
                    className="role-input"
                    checked={role === 'user'}
                    onChange={onChange}
                  />
                  <label htmlFor="role-buyer" className="role-label">
                    Buyer
                  </label>
                </div>

                <div className="role-option">
                  <input
                    type="radio"
                    id="role-seller"
                    name="role"
                    value="seller"
                    className="role-input"
                    checked={role === 'seller'}
                    onChange={onChange}
                  />
                  <label htmlFor="role-seller" className="role-label">
                    Seller
                  </label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="register-button"
              disabled={loading}
            >
              <UserPlus size={20} />
              <span>{loading ? 'Creating Account...' : 'Sign up'}</span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
