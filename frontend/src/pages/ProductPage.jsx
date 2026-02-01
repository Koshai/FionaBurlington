import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { fetchProductById } from '../services/products';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { FALLBACK_IMAGE } from '../lib/imageUrls';

export function ProductPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    setLoading(true);
    fetchProductById(slug)
      .then((data) => setProduct(data.product ?? data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-[3/4] bg-[var(--color-brand)]/10 animate-pulse rounded" />
          <div className="space-y-4">
            <div className="h-8 bg-[var(--color-brand)]/10 animate-pulse w-3/4 rounded" />
            <div className="h-6 bg-[var(--color-brand)]/10 animate-pulse w-1/2 rounded" />
            <div className="h-24 bg-[var(--color-brand)]/10 animate-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="text-xl font-semibold text-[var(--color-brand)] mb-2">Product not found</h2>
        <Link to="/shop" className="text-[var(--color-accent)] hover:underline">Back to Shop</Link>
      </div>
    );
  }

  const price = product.salePrice ?? product.price;
  const hasSale = product.salePrice != null && product.salePrice < product.price;
  const imageUrl = product.imageUrl ?? product.images?.[0] ?? FALLBACK_IMAGE;

  const handleAddToBag = () => {
    addItem({
      productId: product.id,
      quantity,
      price,
      name: product.name,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <nav className="text-sm text-[var(--color-brand-muted)] mb-6">
        <Link to="/" className="hover:text-[var(--color-brand)]">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-[var(--color-brand)]">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--color-brand)]">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <div className="aspect-[3/4] bg-[var(--color-brand)]/5 overflow-hidden">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover object-center"
            onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
          />
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)] mb-2">
            {product.name}
          </h1>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xl font-semibold text-[var(--color-brand)]">
              ${typeof price === 'number' ? price.toFixed(2) : price}
            </span>
            {hasSale && (
              <span className="text-[var(--color-brand-muted)] line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
          {product.description && (
            <p className="text-[var(--color-brand-muted)] mb-6">{product.description}</p>
          )}

          <div className="flex items-center gap-4 mb-6">
            <label htmlFor="quantity" className="text-sm font-medium">Quantity</label>
            <select
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="border border-[var(--color-brand)]/20 rounded px-3 py-2 text-sm bg-[var(--color-cream)]"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>

          <Button
            variant="primary"
            size="lg"
            className="w-full md:w-auto"
            onClick={handleAddToBag}
          >
            Add to Bag
          </Button>

          <p className="mt-4 text-sm text-[var(--color-brand-muted)]">
            Free shipping on orders over $150. Easy returns.
          </p>
        </div>
      </div>
    </div>
  );
}
