import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  matricNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  level: string;
  department: string;
  faculty: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (matricNumber: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth data on app load
    const storedUser = localStorage.getItem('ums_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (matricNumber: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Mock authentication - in real app, this would call an API
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
    
    // Mock user data for demonstration
    if (matricNumber === 'UMS/CS/2022/001' && password === 'password123') {
      const userData: User = {
        id: '1',
        matricNumber: 'UMS/CS/2022/001',
        firstName: 'Adebayo',
        lastName: 'John',
        email: 'adebayo.john@student.ums.edu.ng',
        level: '200',
        department: 'Computer Science',
        faculty: 'Faculty of Sciences'
      };
      
      setUser(userData);
      localStorage.setItem('ums_user', JSON.stringify(userData));
      setIsLoading(false);
      return true;
    } else {
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ums_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}