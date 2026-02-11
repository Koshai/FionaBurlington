/**
 * Wishlist page: displays saved products.
 */
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { FALLBACK_IMAGE } from '../lib/imageUrls';

export function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-2xl font-semibold text-[var(--color-brand)] mb-4">Your Wishlist</h1>
        <p className="text-[var(--color-brand-muted)] mb-8">
          You haven't saved any items yet. Browse our collection and tap the heart to save your favourites.
        </p>
        <Link to="/shop">
          <Button variant="primary">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  const handleAddToBag = (product) => {
    const price = product.salePrice ?? product.price;
    addItem({
      productId: product.id,
      quantity: 1,
      price,
      name: product.name,
      imageUrl: product.imageUrl,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <h1 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)] mb-2">
        Your Wishlist
      </h1>
      <p className="text-[var(--color-brand-muted)] mb-8">
        {items.length} saved item{items.length !== 1 ? 's' : ''}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((product) => {
          const price = product.salePrice ?? product.price;
          const hasSale = product.salePrice != null && product.salePrice < product.price;
          const imageUrl = product.imageUrl ?? FALLBACK_IMAGE;

          return (
            <article key={product.id} className="group">
              <Link to={`/product/${product.slug || product.id}`} className="block">
                <div className="aspect-[3/4] bg-[var(--color-brand)]/5 overflow-hidden relative mb-3">
                  <img
                    src={imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
                  />
                  {hasSale && (
                    <span className="absolute top-2 left-2 bg-[var(--color-accent)] text-white text-xs font-medium px-2 py-1">
                      Sale
                    </span>
                  )}
                  {/* Remove button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      removeFromWishlist(product.id);
                    }}
                    aria-label="Remove from wishlist"
                    className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-[var(--color-cream)]/95 border border-[var(--color-brand)]/10 hover:scale-110 transition-transform"
                  >
                    <span className="text-base leading-none text-[var(--color-accent)]">♥</span>
                  </button>
                </div>
                <h3 className="font-medium text-[var(--color-brand)] mb-1 group-hover:underline">{product.name}</h3>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-[var(--color-brand)]">
                    ${typeof price === 'number' ? price.toFixed(2) : price}
                  </span>
                  {hasSale && product.price != null && (
                    <span className="text-sm text-[var(--color-brand-muted)] line-through">
                      ${Number(product.price).toFixed(2)}
                    </span>
                  )}
                </div>
              </Link>
              <Button
                variant="secondary"
                size="sm"
                className="w-full mt-2"
                onClick={() => handleAddToBag(product)}
              >
                Add to Bag
              </Button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
