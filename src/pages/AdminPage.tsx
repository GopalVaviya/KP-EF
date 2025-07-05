import React, { useState, useEffect } from 'react';
import AdminLogin from '../components/admin/AdminLogin';
import AdminDashboard from '../components/admin/AdminDashboard';
import { useSession } from '../hooks/useSession';

const AdminPage: React.FC = () => {
  const { isAuthenticated, logout, isLoading } = useSession();
  const [localIsAuthenticated, setLocalIsAuthenticated] = useState(false);

  // Sync with session hook
  useEffect(() => {
    setLocalIsAuthenticated(isAuthenticated);
  }, [isAuthenticated]);

  const handleLogin = (success: boolean) => {
    if (success) {
      setLocalIsAuthenticated(true);
    }
  };

  const handleLogout = () => {
    logout();
    setLocalIsAuthenticated(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {!localIsAuthenticated ? (
        <AdminLogin onLogin={handleLogin} />
      ) : (
        <AdminDashboard onLogout={handleLogout} />
      )}
    </div>
  );
};

export default AdminPage;
