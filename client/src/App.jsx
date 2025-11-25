// client/src/App.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginForm from './components/LoginForm';
import FlightList from './components/FlightList';
import FlightDetail from './components/FlightDetail';
import FlightManagement from './components/FlightManagement';

// Hanya untuk pengguna yang sudah login
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

// Hanya untuk admin
function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!user || user.role !== 'admin') return <Navigate to="/login" replace />;
  return children;
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Halaman publik */}
        <Route path="/login" element={<LoginForm />} />

        {/* Rute terlindungi: hanya untuk user yang login */}
        <Route
          path="/flights"
          element={
            <ProtectedRoute>
              <FlightList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/flights/:id"
          element={
            <ProtectedRoute>
              <FlightDetail />
            </ProtectedRoute>
          }
        />

        {/* Rute admin */}
        <Route
          path="/"
          element={
            <AdminRoute>
              <FlightManagement />
            </AdminRoute>
          }
        />

        {/* Redirect rute tidak dikenal ke login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;