import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { DEMO_CREDENTIALS } from '../utils/constants';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('sentinel_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('sentinel_user');
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (username, password) => {
    await new Promise((r) => setTimeout(r, 600));
    if (username === DEMO_CREDENTIALS.username && password === DEMO_CREDENTIALS.password) {
      const userData = {
        id: 'USR-001',
        username,
        name: 'Commander Alpha',
        role: 'commander',
        rank: 'Colonel',
        avatar: null,
      };
      localStorage.setItem('sentinel_user', JSON.stringify(userData));
      localStorage.setItem('sentinel_token', 'demo-jwt-token-sentinel-x');
      setUser(userData);
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials. Use commander / sentinel2026' };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('sentinel_user');
    localStorage.removeItem('sentinel_token');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export default AuthContext;
