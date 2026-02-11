/**
 * Auth context: provides authentication state throughout the app.
 */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  isAuthConfigured,
  getUser,
  signIn as authSignIn,
  signUp as authSignUp,
  signOut as authSignOut,
  resetPassword as authResetPassword,
  updateProfile as authUpdateProfile,
  onAuthStateChange,
} from '../services/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const configured = isAuthConfigured();

  // Initialize: check for existing session
  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }

    getUser()
      .then((u) => setUser(u))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));

    // Subscribe to auth changes
    const unsubscribe = onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        setUser(session?.user ?? null);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
      }
    });

    return unsubscribe;
  }, [configured]);

  const signIn = useCallback(async ({ email, password }) => {
    setError(null);
    try {
      const { user: u } = await authSignIn({ email, password });
      setUser(u);
      return u;
    } catch (err) {
      setError(err.message || 'Sign in failed');
      throw err;
    }
  }, []);

  const signUp = useCallback(async ({ email, password, fullName }) => {
    setError(null);
    try {
      const { user: u } = await authSignUp({ email, password, fullName });
      setUser(u);
      return u;
    } catch (err) {
      setError(err.message || 'Sign up failed');
      throw err;
    }
  }, []);

  const signOut = useCallback(async () => {
    setError(null);
    try {
      await authSignOut();
      setUser(null);
    } catch (err) {
      setError(err.message || 'Sign out failed');
      throw err;
    }
  }, []);

  const resetPassword = useCallback(async (email) => {
    setError(null);
    try {
      await authResetPassword(email);
    } catch (err) {
      setError(err.message || 'Password reset failed');
      throw err;
    }
  }, []);

  const updateProfile = useCallback(async ({ fullName }) => {
    setError(null);
    try {
      await authUpdateProfile({ fullName });
      // Refresh user data
      const u = await getUser();
      setUser(u);
    } catch (err) {
      setError(err.message || 'Profile update failed');
      throw err;
    }
  }, []);

  const value = {
    user,
    loading,
    error,
    configured,
    isAuthenticated: !!user,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
