import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';

export function CheckoutSuccessPage() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const { clearCart } = useCart();
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    if (sessionId && !cleared) {
      clearCart();
      setCleared(true);
    }
  }, [sessionId, clearCart, cleared]);

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-16 text-center">
      <h1 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)] mb-4">
        Thank You for Your Order
      </h1>
      <p className="text-[var(--color-brand-muted)] mb-8">
        Your payment was successful. We&apos;ll send you an email confirmation shortly.
      </p>
      {sessionId && (
        <p className="text-sm text-[var(--color-brand-muted)] mb-8">
          Order reference: <code className="bg-[var(--color-brand)]/5 px-2 py-1 rounded">{sessionId.slice(0, 20)}…</code>
        </p>
      )}
      <Link to="/shop">
        <Button variant="primary">Continue Shopping</Button>
      </Link>
    </div>
  );
}
