/**
 * Application configuration.
 * In production, ensure VITE_API_BASE is set in your environment.
 */
export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE ?? '/api',
  stripePublishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ?? '',
  siteName: 'Fiona Burlington',
  siteTagline: 'Lifestyle Brand',
};
