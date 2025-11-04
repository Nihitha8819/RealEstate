import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '/src/contexts/AuthContext.jsx';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const { email, password } = formData;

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
    if (!email || !password) {
      return toast.error('Please fill in all fields');
    }
    setLoading(true);
    await login(formData);
    setLoading(false);
  };

  return (
    <>
      <style>{`
        /* === Full-screen Layout (MODIFIED) === */
        .login-page {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100vh; /* CHANGED from min-height */
          width: 100vw; /* ADDED */
          background-color: ${colors.charcoalLightest};
          padding: 2rem 1rem;
          box-sizing: border-box; /* ADDED */
        }

        .login-container {
          width: 100%;
          max-width: 28rem;
          background: ${colors.white};
          padding: 2.5rem 2rem;
          border-radius: 1rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          border: 1px solid ${colors.charcoalLight};
        }

        .login-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .login-title {
          font-size: 2rem;
          font-weight: 800;
          color: ${colors.charcoalDarkest};
          margin-bottom: 0.5rem;
        }

        .login-subtitle {
          font-size: 1rem;
          color: ${colors.charcoalDark};
        }

        .login-subtitle-link {
          color: ${colors.mintMedium};
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .login-subtitle-link:hover {
          color: ${colors.mintDark};
        }

        /* === Form === */
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .login-input-wrapper {
          position: relative;
          width: 100%;
        }

        .login-input-icon {
          position: absolute;
          top: 50%;
          left: 0.85rem;
          transform: translateY(-50%);
          color: ${colors.charcoalMedium};
          pointer-events: none;
        }

        .login-input {
          width: 100%;
          padding: 0.9rem 1rem 0.9rem 2.8rem;
          border: 1px solid ${colors.charcoalLight};
          border-radius: 0.75rem;
          font-size: 1rem;
          color: ${colors.charcoalDarkest};
          background-color: ${colors.white};
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .login-input::placeholder {
          color: ${colors.charcoalMedium};
        }

        .login-input:focus {
          outline: none;
          border-color: ${colors.mintMedium};
          box-shadow: 0 0 0 3px ${colors.mintLight};
        }

        /* === Button === */
        .login-button {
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

        .login-button:hover {
          background-color: ${colors.mintDark};
          box-shadow: 0 4px 12px rgba(5, 150, 105, 0.3);
        }

        .login-button:focus {
          outline: none;
          box-shadow: 0 0 0 3px ${colors.mintLight};
        }

        .login-button:disabled {
          background-color: ${colors.mintLight};
          color: ${colors.mintDark};
          cursor: not-allowed;
          opacity: 0.7;
        }

        /* Responsive adjustments */
        @media (max-width: 480px) {
          .login-container {
            padding: 2rem 1.5rem;
          }
          .login-title {
            font-size: 1.75rem;
          }
          .login-input {
            padding: 0.9rem 1rem 0.9rem 2.5rem;
          }
          .login-input-icon {
            left: 0.75rem;
          }
        }
      `}</style>

      <div className="login-page">
        <div className="login-container">
          <div className="login-header">
            <h2 className="login-title">Sign in to your account</h2>
            <p className="login-subtitle">
              Or{' '}
              <Link to="/register" className="login-subtitle-link">
                create a new account
              </Link>
            </p>
          </div>

          <form onSubmit={onSubmit} className="login-form">
            {/* Email Input */}
            <div className="login-input-wrapper">
              <Mail className="login-input-icon" size={20} />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="login-input"
                placeholder="Email address"
                value={email}
                onChange={onChange}
              />
            </div>

            {/* Password Input */}
            <div className="login-input-wrapper">
              <Lock className="login-input-icon" size={20} />
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="login-input"
                placeholder="Password"
                value={password}
                onChange={onChange}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              <LogIn size={20} />
              <span>{loading ? 'Signing in...' : 'Sign in'}</span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;