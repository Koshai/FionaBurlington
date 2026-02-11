/**
 * Displays recently viewed products in a horizontal scroll.
 */
import { Link } from 'react-router-dom';
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed';
import { FALLBACK_IMAGE } from '../../lib/imageUrls';

export function RecentlyViewed({ excludeProductId }) {
  const { items } = useRecentlyViewed();

  // Filter out the current product, limit display to 8
  const visible = items
    .filter((p) => String(p.id) !== String(excludeProductId))
    .slice(0, 8);

  if (visible.length === 0) return null;

  return (
    <section className="mt-12 pt-10 border-t border-[var(--color-brand)]/10">
      <h2 className="text-xl md:text-2xl font-semibold text-[var(--color-brand)] mb-6">
        Recently Viewed
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-thin">
        {visible.map((product) => {
          const price = product.salePrice ?? product.price;
          const hasSale = product.salePrice != null && product.salePrice < product.price;

          return (
            <Link
              key={product.id}
              to={`/product/${product.slug || product.id}`}
              className="shrink-0 w-36 sm:w-44 group"
            >
              <div className="aspect-[3/4] bg-[var(--color-brand)]/5 overflow-hidden rounded mb-2">
                <img
                  src={product.imageUrl || FALLBACK_IMAGE}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
                />
              </div>
              <h3 className="text-sm font-medium text-[var(--color-brand)] truncate group-hover:underline">
                {product.name}
              </h3>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-[var(--color-brand)]">
                  ${typeof price === 'number' ? price.toFixed(2) : price}
                </span>
                {hasSale && (
                  <span className="text-xs text-[var(--color-brand-muted)] line-through">
                    ${Number(product.price).toFixed(2)}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
