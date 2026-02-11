import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { FALLBACK_IMAGE } from '../lib/imageUrls';

export function CartPage() {
  const { items, itemCount, updateQuantity, removeItem } = useCart();

  if (itemCount === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-2xl font-semibold text-[var(--color-brand)] mb-4">Your Bag is Empty</h1>
        <p className="text-[var(--color-brand-muted)] mb-8">Add items to get started.</p>
        <Link to="/shop">
          <Button variant="primary">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  // Cart items may not have full product data from API; we store id, name, price, quantity
  const subtotal = items.reduce((sum, i) => sum + (Number(i.price) || 0) * i.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <h1 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)] mb-8">Your Bag</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          {items.map((item) => (
            <div
              key={`${item.productId}-${item.variantId ?? 'default'}`}
              className="flex gap-4 py-4 border-b border-[var(--color-brand)]/10"
            >
              <div className="w-24 h-32 bg-[var(--color-brand)]/5 flex-shrink-0 rounded overflow-hidden">
                <img
                  src={item.imageUrl || FALLBACK_IMAGE}
                  alt={item.name ?? 'Product'}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-[var(--color-brand)]">{item.name ?? `Product ${item.productId}`}</h3>
                {/* Variant info (size / color) */}
                {(item.size || item.color) && (
                  <p className="text-xs text-[var(--color-brand-muted)] mt-0.5">
                    {[item.color, item.size].filter(Boolean).join(' / ')}
                  </p>
                )}
                <p className="text-[var(--color-brand-muted)] mt-1">
                  ${typeof item.price === 'number' ? item.price.toFixed(2) : item.price} each
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <select
                    value={item.quantity}
                    onChange={(e) => updateQuantity({ productId: item.productId, variantId: item.variantId, quantity: Number(e.target.value) })}
                    className="border border-[var(--color-brand)]/20 rounded px-2 py-1 text-sm w-16 bg-[var(--color-cream)]"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => removeItem({ productId: item.productId, variantId: item.variantId })}
                    className="text-sm text-[var(--color-brand-muted)] hover:text-red-600 underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-right font-medium">
                ${((Number(item.price) || 0) * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className="md:col-span-1">
          <div className="bg-[var(--color-cream)] border border-[var(--color-brand)]/10 rounded p-6 sticky top-24">
            <h3 className="font-semibold text-[var(--color-brand)] mb-4">Summary</h3>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-[var(--color-brand-muted)]">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-[var(--color-brand-muted)] mb-4">Shipping calculated at checkout.</p>
            <Link to="/checkout" className="block">
              <Button variant="primary" size="lg" className="w-full">
                Checkout
              </Button>
            </Link>
            <Link to="/shop" className="block mt-3 text-center text-sm text-[var(--color-accent)] hover:underline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
