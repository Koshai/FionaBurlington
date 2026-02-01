import { ProductCard } from './ProductCard';

/**
 * @param {{ products: Array }} props
 */
export function ProductGrid({ products }) {
  if (!products?.length) {
    return (
      <div className="text-center py-16 text-[var(--color-brand-muted)]">
        No products found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
