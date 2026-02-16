import { useState, useCallback, useEffect } from 'react';
import type { User, LoginCredentials, RegisterData } from '@/types/auth';

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Check localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('seo_audit_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setIsAuthenticated(true);
    }
  }, []);

  const login = useCallback(async (credentials: LoginCredentials): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Check stored users
    const users = JSON.parse(localStorage.getItem('seo_audit_users') || '[]');
    const foundUser = users.find((u: any) => 
      u.email === credentials.email && u.password === credentials.password
    );
    
    if (foundUser) {
      const userData: User = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        isPremium: foundUser.isPremium || false,
        createdAt: foundUser.createdAt,
      };
      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('seo_audit_user', JSON.stringify(userData));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  }, []);

  const register = useCallback(async (data: RegisterData): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('seo_audit_users') || '[]');
    if (users.some((u: any) => u.email === data.email)) {
      setIsLoading(false);
      return false;
    }
    
    const newUser = {
      id: generateId(),
      email: data.email,
      name: data.name,
      password: data.password,
      isPremium: false,
      createdAt: new Date().toISOString(),
    };
    
    users.push(newUser);
    localStorage.setItem('seo_audit_users', JSON.stringify(users));
    
    const userData: User = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      isPremium: false,
      createdAt: newUser.createdAt,
    };
    
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('seo_audit_user', JSON.stringify(userData));
    setIsLoading(false);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('seo_audit_user');
  }, []);

  const upgradeToPremium = useCallback(async (): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (user) {
      const updatedUser = { ...user, isPremium: true };
      setUser(updatedUser);
      localStorage.setItem('seo_audit_user', JSON.stringify(updatedUser));
      
      // Update in users list
      const users = JSON.parse(localStorage.getItem('seo_audit_users') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex].isPremium = true;
        localStorage.setItem('seo_audit_users', JSON.stringify(users));
      }
    }
    
    setIsLoading(false);
    return true;
  }, [user]);

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    upgradeToPremium,
  };
};
