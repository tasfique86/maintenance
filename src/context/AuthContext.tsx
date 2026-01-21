import React, { createContext, useContext, useEffect, useState } from "react";
import {
  login as loginService,
  logout as logoutService,
} from "../services/auth";
import { getToken } from "../utils/storage";

interface AuthContextType {
  isSignedIn: boolean;
  isLoading: boolean;
  signIn: (username: string, pass: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing token
    const checkAuth = async () => {
      try {
        const token = await getToken();
        setIsSignedIn(!!token);
      } catch (e) {
        console.error("Auth check failed", e);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const signIn = async (username: string, pass: string) => {
    try {
      await loginService(username, pass);
      setIsSignedIn(true);
    } catch (error) {
      console.log("Login failed :", error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await logoutService();
      setIsSignedIn(false);
    } catch (error) {
      console.error("Logout failed", error);
      setIsSignedIn(false); // Force signout anyway
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isSignedIn,
        isLoading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
