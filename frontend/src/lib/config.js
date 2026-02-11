/**
 * Application configuration.
 * In production, ensure environment variables are set.
 */
export const config = {
  // API
  apiBaseUrl: import.meta.env.VITE_API_BASE ?? '/api',

  // Stripe
  stripePublishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ?? '',

  // Supabase Auth
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL ?? '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY ?? '',

  // Site
  siteName: 'Fiona Burlington',
  siteTagline: 'Lifestyle Brand',
};
