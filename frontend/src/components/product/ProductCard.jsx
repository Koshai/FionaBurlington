import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { Button } from '../ui/Button';
import { FALLBACK_IMAGE } from '../../lib/imageUrls';

/**
 * @param {Object} product - { id, name, slug?, price, salePrice?, imageUrl?, images?, likes?, review_count? }
 */
export function ProductCard({ product }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const slug = product.slug ?? product.id;
  const price = product.salePrice ?? product.price;
  const hasSale = product.salePrice != null && product.salePrice < product.price;
  const imageUrl = product.imageUrl ?? product.images?.[0] ?? FALLBACK_IMAGE;
  const likes = product.likes ?? product.like_count ?? 0;
  const reviewCount = product.review_count ?? product.reviews ?? 0;
  const wishlisted = isInWishlist(product.id);

  const handleAddToBag = (e) => {
    e.preventDefault();
    addItem({ productId: product.id, quantity: 1, price, name: product.name, imageUrl });
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article className="group">
      <Link to={`/product/${slug}`} className="block">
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
          {/* Wishlist heart button */}
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-[var(--color-cream)]/95 border border-[var(--color-brand)]/10 hover:scale-110 transition-transform"
          >
            <span className={`text-base leading-none ${wishlisted ? 'text-[var(--color-accent)]' : 'text-[var(--color-brand-muted)]'}`}>
              {wishlisted ? '♥' : '♡'}
            </span>
          </button>
          {/* Likes badge - bottom left */}
          {likes > 0 && (
            <span className="absolute bottom-2 left-2 flex items-center gap-1 bg-[var(--color-cream)]/95 text-[var(--color-brand)] text-xs font-medium px-2 py-1 rounded border border-[var(--color-brand)]/10">
              <span aria-hidden>♥</span> {likes}
            </span>
          )}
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
          {reviewCount > 0 && (
            <span className="text-sm text-[var(--color-brand-muted)]">
              ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
            </span>
          )}
        </div>
      </Link>
      <Button
        variant="secondary"
        size="sm"
        className="w-full mt-2"
        onClick={handleAddToBag}
      >
        Add to Bag
      </Button>
    </article>
  );
}
