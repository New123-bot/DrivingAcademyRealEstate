import React, { createContext, useContext, useState, useEffect } from 'react';
import { DBService } from '../services/db';
import { isFirebaseSupported } from '../firebase/config';

interface AuthContextType {
  user: any | null;
  loading: boolean;
  isFirebaseSupported: boolean;
  login: (email: string, password: string) => Promise<any>;
  register: (email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
  updateProfile: (name: string, email: string, imageURL?: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Unsubscribe listener
    const unsubscribe = DBService.subscribeAuthChanges((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const respUser = await DBService.login(email, password);
      setUser(respUser);
      return respUser;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const register = async (email: string, password: string) => {
    setLoading(true);
    try {
      const respUser = await DBService.register(email, password);
      setUser(respUser);
      return respUser;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await DBService.logout();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (name: string, email: string, imageURL?: string) => {
    await DBService.updateAdminProfile(name, email, imageURL);
    // Reload state manually if simulation
    setUser((prev: any) => prev ? { ...prev, name, email, photoURL: imageURL || prev.photoURL } : null);
  };

  const updatePassword = async (password: string) => {
    await DBService.updateAdminPassword(password);
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      isFirebaseSupported,
      login,
      register,
      logout,
      updateProfile,
      updatePassword
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
