"use client";
import { useContext } from 'react';
// Corrected import path assuming AuthContext.tsx is in src/context/AuthContext.tsx
import { AuthContext } from '@/context/AuthContext'; 
import type { User } from 'firebase/auth';


interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}


export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
