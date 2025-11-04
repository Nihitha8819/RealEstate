import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// --- FIX: Removed .jsx extension, letting Vite resolve the file ---
import App from './App';
import { BrowserRouter } from 'react-router-dom';
// --- FIX: Changed to a relative path and removed .jsx extension ---
import { AuthProvider } from './contexts/AuthContext';
import { Toaster } from 'react-hot-toast';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      {/* This provider gives all children (like App) access to the auth context */}
      <AuthProvider>
        <App />
        <Toaster position="top-right" />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

