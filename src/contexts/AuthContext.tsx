import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (provider: 'google' | 'github' | 'email', email?: string, password?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for persistent session
    const savedUser = localStorage.getItem('mnemo_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (provider: 'google' | 'github' | 'email', email?: string, password?: string) => {
    setLoading(true);
    // Simulate real OAuth delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Create actual simulated user based on provider
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: provider === 'email' ? (email?.split('@')[0] || 'Email User') : (provider === 'google' ? 'Chaitra Gowda' : 'Developer Admin'),
      email: email || (provider === 'google' ? 'chaigowda057@gmail.com' : 'admin@mnemo.ai'),
      avatar: provider === 'google' 
        ? 'https://picsum.photos/seed/google/200/200' 
        : 'https://picsum.photos/seed/github/200/200',
      role: 'Pro Archivist',
      level: 12,
      password: provider === 'email' ? password : undefined,
      loginMethod: provider
    };

    setUser(mockUser);
    localStorage.setItem('mnemo_user', JSON.stringify(mockUser));
    setLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mnemo_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
