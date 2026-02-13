import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../api/expenses';

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  login: (userId: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const userId = sessionStorage.getItem('devUserId');

    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`/api/v1/users/${userId}`);
      if (response.ok) {
        const user = await response.json();
        setCurrentUser(user);
      } else {
        sessionStorage.removeItem('devUserId');
      }
    } catch (error) {
      console.error('Error checking login:', error);
      sessionStorage.removeItem('devUserId');
    } finally {
      setLoading(false);
    }
  };

  const login = async (userId: string): Promise<void> => {
    sessionStorage.setItem('devUserId', userId);
    await checkLogin();
  };

  const logout = () => {
    sessionStorage.removeItem('devUserId');
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
