/**
 * Auth service: Supabase authentication wrapper.
 * Handles sign in, sign up, sign out, and session management.
 */
import { createClient } from '@supabase/supabase-js';
import { config } from '../lib/config';

// Create Supabase client (only if credentials are configured)
const supabaseUrl = config.supabaseUrl || import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = config.supabaseAnonKey || import.meta.env.VITE_SUPABASE_ANON_KEY;

let supabase = null;
if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

/**
 * Check if Supabase auth is configured.
 */
export function isAuthConfigured() {
  return supabase !== null;
}

/**
 * Get current session.
 */
export async function getSession() {
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

/**
 * Get current user.
 */
export async function getUser() {
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getUser();
  if (error && error.message !== 'Auth session missing!') throw error;
  return data?.user ?? null;
}

/**
 * Sign up with email and password.
 */
export async function signUp({ email, password, fullName }) {
  if (!supabase) throw new Error('Auth not configured');
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });
  
  if (error) throw error;
  return data;
}

/**
 * Sign in with email and password.
 */
export async function signIn({ email, password }) {
  if (!supabase) throw new Error('Auth not configured');
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) throw error;
  return data;
}

/**
 * Sign out the current user.
 */
export async function signOut() {
  if (!supabase) return;
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

/**
 * Send password reset email.
 */
export async function resetPassword(email) {
  if (!supabase) throw new Error('Auth not configured');
  
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/account/reset-password`,
  });
  
  if (error) throw error;
}

/**
 * Update password (for logged-in user or after reset).
 */
export async function updatePassword(newPassword) {
  if (!supabase) throw new Error('Auth not configured');
  
  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });
  
  if (error) throw error;
}

/**
 * Update user profile.
 */
export async function updateProfile({ fullName }) {
  if (!supabase) throw new Error('Auth not configured');
  
  const { error } = await supabase.auth.updateUser({
    data: { full_name: fullName },
  });
  
  if (error) throw error;
}

/**
 * Subscribe to auth state changes.
 * Returns unsubscribe function.
 */
export function onAuthStateChange(callback) {
  if (!supabase) return () => {};
  
  const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });
  
  return () => subscription.unsubscribe();
}

/**
 * Get Supabase client for direct access if needed.
 */
export function getSupabaseClient() {
  return supabase;
}
