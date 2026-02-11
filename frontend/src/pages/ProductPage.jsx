/**
 * Product detail page with variants, wishlist, and related products.
 */
import { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProductById, fetchProducts } from '../services/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Button } from '../components/ui/Button';
import { ProductGrid } from '../components/product/ProductGrid';
import { RecentlyViewed } from '../components/product/RecentlyViewed';
import { ReviewSection } from '../components/product/ReviewSection';
import { ProductDetailSkeleton, ProductGridSkeleton } from '../components/common/LoadingSkeleton';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { FALLBACK_IMAGE } from '../lib/imageUrls';

/** Fallback sizes if API doesn't provide them */
const FALLBACK_SIZES = {
  dresses: ['XS', 'S', 'M', 'L', 'XL'],
  clothing: ['XS', 'S', 'M', 'L', 'XL'],
  workwear: ['XS', 'S', 'M', 'L', 'XL'],
  occasion: ['XS', 'S', 'M', 'L', 'XL'],
  shoes: ['36', '37', '38', '39', '40', '41'],
  accessories: ['One Size'],
};

/** Fallback colour palette if API doesn't provide them */
const FALLBACK_COLORS = [
  { name: 'Black', hex: '#1a1a1a' },
  { name: 'Navy', hex: '#1b2a4a' },
  { name: 'Ivory', hex: '#f5f0e8' },
];

function getFallbackColors(productId) {
  const seed = parseInt(productId, 10) || 1;
  const count = 2 + (seed % 3);
  const startIdx = seed % FALLBACK_COLORS.length;
  const colors = [];
  for (let i = 0; i < count; i++) {
    colors.push(FALLBACK_COLORS[(startIdx + i) % FALLBACK_COLORS.length]);
  }
  return colors;
}

export function ProductPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [relatedLoading, setRelatedLoading] = useState(true);
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addViewed } = useRecentlyViewed();

  useEffect(() => {
    setLoading(true);
    setSelectedSize('');
    setSelectedColor('');
    setQuantity(1);
    fetchProductById(slug)
      .then((data) => {
        const p = data.product ?? data;
        setProduct(p);
        // Fetch related products from same category
        if (p?.category) {
          fetchProducts({ category: p.category })
            .then((d) => {
              const all = d.products ?? d ?? [];
              // Exclude current product, limit to 4
              setRelatedProducts(all.filter((r) => String(r.id) !== String(p.id)).slice(0, 4));
            })
            .catch(() => setRelatedProducts([]))
            .finally(() => setRelatedLoading(false));
        } else {
          setRelatedLoading(false);
        }
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  // Scroll to top on product change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  // Track recently viewed
  useEffect(() => {
    if (product) {
      addViewed(product);
    }
  }, [product, addViewed]);

  // Use API-provided sizes/colors, fall back to client-side defaults
  const sizes = useMemo(() => {
    if (!product) return [];
    if (product.sizes?.length) return product.sizes;
    return FALLBACK_SIZES[product.category] ?? FALLBACK_SIZES.clothing;
  }, [product]);

  const colors = useMemo(() => {
    if (!product) return [];
    if (product.colors?.length) return product.colors;
    return getFallbackColors(product.id);
  }, [product]);

  if (loading) {
    return <ProductDetailSkeleton />;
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
  const wishlisted = isInWishlist(product.id);
  const likes = product.likes ?? 0;
  const reviewCount = product.review_count ?? 0;

  const handleAddToBag = () => {
    addItem({
      productId: product.id,
      variantId: `${selectedSize || 'default'}-${selectedColor || 'default'}`,
      quantity,
      price,
      name: product.name,
      imageUrl,
      size: selectedSize,
      color: selectedColor,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav className="text-sm text-[var(--color-brand-muted)] mb-6">
        <Link to="/" className="hover:text-[var(--color-brand)]">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-[var(--color-brand)]">Shop</Link>
        {product.category && (
          <>
            <span className="mx-2">/</span>
            <Link to={`/shop?category=${product.category}`} className="hover:text-[var(--color-brand)] capitalize">
              {product.category}
            </Link>
          </>
        )}
        <span className="mx-2">/</span>
        <span className="text-[var(--color-brand)]">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {/* Product image */}
        <div className="aspect-[3/4] bg-[var(--color-brand)]/5 overflow-hidden relative">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover object-center"
            onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
          />
          {hasSale && (
            <span className="absolute top-3 left-3 bg-[var(--color-accent)] text-white text-xs font-medium px-3 py-1.5 rounded">
              Sale
            </span>
          )}
        </div>

        {/* Product details */}
        <div>
          <div className="flex items-start justify-between gap-4 mb-2">
            <h1 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)]">
              {product.name}
            </h1>
            {/* Wishlist button */}
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className="shrink-0 w-10 h-10 flex items-center justify-center rounded-full border border-[var(--color-brand)]/15 hover:border-[var(--color-accent)] transition-colors"
            >
              <span className={`text-xl leading-none ${wishlisted ? 'text-[var(--color-accent)]' : 'text-[var(--color-brand-muted)]'}`}>
                {wishlisted ? '♥' : '♡'}
              </span>
            </button>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xl font-semibold text-[var(--color-brand)]">
              ${typeof price === 'number' ? price.toFixed(2) : price}
            </span>
            {hasSale && (
              <span className="text-[var(--color-brand-muted)] line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          {/* Likes & reviews */}
          {(likes > 0 || reviewCount > 0) && (
            <div className="flex items-center gap-4 mb-4 text-sm text-[var(--color-brand-muted)]">
              {likes > 0 && (
                <span className="flex items-center gap-1">
                  <span className="text-[var(--color-accent)]">♥</span> {likes} loves
                </span>
              )}
              {reviewCount > 0 && (
                <span>{reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}</span>
              )}
            </div>
          )}

          {product.description && (
            <p className="text-[var(--color-brand-muted)] mb-6">{product.description}</p>
          )}

          {/* Color selector */}
          {colors.length > 0 && (
            <div className="mb-6">
              <label className="text-sm font-medium text-[var(--color-brand)] mb-2 block">
                Colour{selectedColor ? `: ${selectedColor}` : ''}
              </label>
              <div className="flex gap-2 flex-wrap">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    aria-label={color.name}
                    title={color.name}
                    className={`w-9 h-9 rounded-full border-2 transition-all ${
                      selectedColor === color.name
                        ? 'border-[var(--color-accent)] ring-2 ring-[var(--color-accent)]/30 scale-110'
                        : 'border-[var(--color-brand)]/20 hover:border-[var(--color-brand)]/40'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size selector */}
          {sizes.length > 0 && sizes[0] !== 'One Size' && (
            <div className="mb-6">
              <label className="text-sm font-medium text-[var(--color-brand)] mb-2 block">
                Size{selectedSize ? `: ${selectedSize}` : ''}
              </label>
              <div className="flex gap-2 flex-wrap">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[3rem] px-3 py-2 text-sm border rounded transition-all ${
                      selectedSize === size
                        ? 'bg-[var(--color-brand)] text-white border-[var(--color-brand)]'
                        : 'bg-[var(--color-cream)] text-[var(--color-brand)] border-[var(--color-brand)]/20 hover:border-[var(--color-brand)]/50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {sizes[0] === 'One Size' && (
            <p className="text-sm text-[var(--color-brand-muted)] mb-6">One Size</p>
          )}

          {/* Quantity */}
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

          {/* Add to Bag */}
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

      {/* Reviews */}
      <ReviewSection productId={product.id} />

      {/* Related Products – "You May Also Like" */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[var(--color-brand)]/10">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)]">
              You May Also Like
            </h2>
            {product.category && (
              <Link
                to={`/shop?category=${product.category}`}
                className="text-sm uppercase tracking-wider text-[var(--color-accent)] hover:underline"
              >
                View All
              </Link>
            )}
          </div>
          {relatedLoading ? (
            <ProductGridSkeleton count={4} columns="grid-cols-2 sm:grid-cols-4" />
          ) : (
            <ProductGrid products={relatedProducts} />
          )}
        </section>
      )}

      {/* Recently Viewed */}
      <RecentlyViewed excludeProductId={product.id} />
    </div>
  );
}
