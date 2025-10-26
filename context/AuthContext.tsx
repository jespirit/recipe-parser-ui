import React, { createContext, useContext, useState, useMemo } from 'react';
import { setAccessToken } from '../services/recipeApi'; // Import the function to set the in-memory token
import { User } from '@/services/authService';

// 1. Define the shape of the context's value
interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (accessToken: string) => void;
  logout: () => void;
}

// 2. Create the context with a default value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 3. Create the Provider component
// This component will wrap our application and hold the actual state
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const isLoggedIn = user !== null;

  // Define the login function
  const login = (accessToken: string, userData: User) => {
    // A. Set the token in our API service for future requests
    setAccessToken(accessToken);
    // B. Update our global state to trigger a UI re-render
    setUser(userData);
  };

  // Define the logout function
  const logout = () => {
    // A. Clear the token in our API service
    setAccessToken(null);
    // B. Update our global state
    setUser(null);
    // NOTE: The actual API call to /auth/logout will be handled in the component
  };
  
  // useMemo ensures the context value object is not recreated on every render
  const value = useMemo(() => ({
    user,
    isLoggedIn,
    login,
    logout,
  }), [user, isLoggedIn]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 4. Create a custom hook for easy access to the context
// This is a best practice to avoid components importing useContext and AuthContext directly
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};