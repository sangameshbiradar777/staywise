import { useContext } from 'react';
import { AuthContext } from '@/src/providers/AuthProvider';
import { AuthContextType } from '@/src/types/auth.types';

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
