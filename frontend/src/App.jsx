import React from 'react';
import { Routes, Route } from 'react-router-dom';

// --- FIX: Paths now match your folder structure ---
import Navbar from './layout/Navbar.jsx';
import Footer from './layout/Footer.jsx';
import ProtectedRoute from './auth/ProtectedRoute.jsx';

// --- FIX: All paths updated from './pages/' to './components/' ---
import Home from './components/Home.jsx';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import Properties from './components/Properties.jsx';
import PropertyDetail from './components/PropertyDetail.jsx'; 
import Dashboard from './components/Dashboard.jsx';
import AddProperty from './components/AddProperty.jsx';
import NotFound from './components/NotFound.jsx';

function App() {
  return (
    // Use the CSS classes defined in index.css
    <div className="app-container">
      <Navbar />
      <main className="app-main">
        <Routes>
          {/* --- Public Routes --- */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:id" element={<PropertyDetail />} />

          {/* --- Protected Seller Routes --- */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-property"
            element={
              <ProtectedRoute>
                <AddProperty />
              </ProtectedRoute>
            }
          />
          
          {/* --- 404 Not Found Route --- */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

