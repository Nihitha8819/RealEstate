import React from 'react';
// --- FIX: Changed to absolute paths from /src/ ---
import { useAuth } from '/src/contexts/AuthContext.jsx';
import { Navigate, useLocation } from 'react-router-dom';
// --- FIX: Changed to absolute paths from /src/ ---
import Spinner from '/src/common/Spinner.jsx'; 

const ProtectedRoute = ({ children }) => {
  const { user, isSeller, loading } = useAuth();
  let location = useLocation();

  if (loading) {
    // These styles replace "min-h-screen flex items-center justify-center bg-gray-50"
    return (
      <>
        <style>{`
          .loading-container {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            background-color: #f9fafb; /* charcoalLightest */
          }
        `}</style>
        <div className="loading-container">
          <Spinner />
        </div>
      </>
    );
  }

  if (!user || !isSeller) {
    // Redirect them to the login page
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;

