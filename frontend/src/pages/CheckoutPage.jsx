import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { useCart } from '../context/CartContext';
import { createCheckoutSession } from '../services/checkout';
import { config } from '../lib/config';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, itemCount, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (itemCount === 0) {
      navigate('/cart', { replace: true });
    }
  }, [itemCount, navigate]);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const baseUrl = window.location.origin;
      const { sessionId, url } = await createCheckoutSession({
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          variantId: i.variantId,
        })),
        successUrl: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${baseUrl}/cart`,
        customerEmail: email || undefined,
      });
      if (url) {
        window.location.href = url;
        return;
      }
      if (config.stripePublishableKey && sessionId) {
        const stripe = await loadStripe(config.stripePublishableKey);
        if (stripe) {
          const { error: stripeError } = await stripe.redirectToCheckout({ sessionId });
          if (stripeError) setError(stripeError.message);
        } else {
          setError('Payment system not configured.');
        }
      } else {
        setError('Checkout not configured. Set VITE_STRIPE_PUBLISHABLE_KEY and backend Stripe keys.');
      }
    } catch (err) {
      setError(err.message || 'Checkout failed.');
    } finally {
      setLoading(false);
    }
  };

  if (itemCount === 0) return null;

  const subtotal = items.reduce((sum, i) => sum + (Number(i.price) || 0) * i.quantity, 0);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <h1 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)] mb-8">Checkout</h1>

      <form onSubmit={handleCheckout} className="space-y-6">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />

        <div className="border border-[var(--color-brand)]/10 rounded p-4 bg-[var(--color-cream)]">
          <h3 className="font-medium text-[var(--color-brand)] mb-2">Order summary</h3>
          <p className="text-sm text-[var(--color-brand-muted)]">
            {itemCount} item(s) — ${subtotal.toFixed(2)}
          </p>
          <p className="text-xs text-[var(--color-brand-muted)] mt-2">
            Shipping and tax calculated at checkout (powered by Stripe).
          </p>
        </div>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={loading}
        >
          {loading ? 'Redirecting to payment…' : 'Proceed to payment'}
        </Button>
      </form>

      <p className="mt-4 text-xs text-[var(--color-brand-muted)]">
        Secure checkout powered by Stripe. You will be redirected to complete payment.
      </p>
    </div>
  );
}
