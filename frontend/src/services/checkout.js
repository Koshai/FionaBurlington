import { api } from './api';

/**
 * Create a Stripe Checkout session for the current cart.
 * @param {Object} payload - { items: [{ productId, quantity }], successUrl, cancelUrl, customerEmail? }
 */
export async function createCheckoutSession(payload) {
  return api.post('/checkout/create-session', payload);
}

/**
 * Fetch order by ID (after successful payment).
 */
export async function fetchOrder(orderId) {
  return api.get(`/orders/${orderId}`);
}
