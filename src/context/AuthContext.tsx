
import type { Session } from '@supabase/supabase-js';
import { createContext, useContext, useState } from 'react';

type AuthContextType = {
  session: Session | null;
  setSession: (session: Session | null) => void;
  hasLocalProfile: boolean;
  setHasLocalProfile: (value: boolean) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [hasLocalProfile, setHasLocalProfile] = useState(false);

  return (
    <AuthContext.Provider
      value={{
        session,
        setSession,
        hasLocalProfile,
        setHasLocalProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
