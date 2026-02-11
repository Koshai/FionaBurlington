/**
 * Shop page with category, sort, and price filters.
 */
import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductGrid } from '../components/product/ProductGrid';
import { ProductGridSkeleton } from '../components/common/LoadingSkeleton';
import { fetchProducts, fetchMostLoved, searchProducts } from '../services/products';
import { CATEGORIES, LIMITS, SORT_OPTIONS } from '../config';

/** Price range filter options */
const PRICE_RANGES = [
  { value: '', label: 'All Prices' },
  { value: '0-50', label: 'Under $50' },
  { value: '50-100', label: '$50 - $100' },
  { value: '100-200', label: '$100 - $200' },
  { value: '200+', label: '$200+' },
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') ?? '';
  const sort = searchParams.get('sort') ?? '';
  const priceRange = searchParams.get('price') ?? '';
  const searchQuery = searchParams.get('q') ?? '';

  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Fetch products
  useEffect(() => {
    setLoading(true);

    // If there's a search query, use search endpoint
    if (searchQuery.trim()) {
      searchProducts(searchQuery, LIMITS.SHOP_PAGE)
        .then((data) => setAllProducts(data.products ?? data ?? []))
        .catch(() => setAllProducts([]))
        .finally(() => setLoading(false));
      return;
    }

    // Otherwise fetch by category/sort
    if (sort === 'most-loved') {
      const params = { limit: LIMITS.SHOP_PAGE };
      if (category) params.category = category;
      fetchMostLoved(params)
        .then((data) => setAllProducts(data.products ?? data ?? []))
        .catch(() => setAllProducts([]))
        .finally(() => setLoading(false));
    } else {
      const params = {};
      if (category) params.category = category;
      fetchProducts(params)
        .then((data) => setAllProducts(data.products ?? data ?? []))
        .catch(() => setAllProducts([]))
        .finally(() => setLoading(false));
    }
  }, [category, sort, searchQuery]);

  // Filter and sort products client-side
  const products = useMemo(() => {
    let filtered = [...allProducts];

    // Price filter
    if (priceRange) {
      if (priceRange === '200+') {
        filtered = filtered.filter((p) => (p.salePrice ?? p.price) >= 200);
      } else {
        const [min, max] = priceRange.split('-').map(Number);
        filtered = filtered.filter((p) => {
          const price = p.salePrice ?? p.price;
          return price >= min && price < max;
        });
      }
    }

    // Sort (if not already sorted by API)
    if (sort === 'price-low') {
      filtered.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
    } else if (sort === 'price-high') {
      filtered.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
    }

    return filtered;
  }, [allProducts, priceRange, sort]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const isSale = window.location.pathname.toLowerCase().includes('sale');
  const isMostLoved = sort === 'most-loved';
  const hasActiveFilters = category || sort || priceRange || searchQuery;

  // Page title
  let pageTitle = 'Shop';
  let pageSubtitle = 'Discover our collection.';
  if (searchQuery) {
    pageTitle = `Search: "${searchQuery}"`;
    pageSubtitle = `${products.length} result${products.length !== 1 ? 's' : ''} found`;
  } else if (isMostLoved) {
    pageTitle = 'Most Loved';
    pageSubtitle = 'Our most loved styles by you.';
  } else if (isSale) {
    pageTitle = 'Sale';
    pageSubtitle = 'Extra savings on selected styles.';
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-semibold text-[var(--color-brand)] mb-2">
        {pageTitle}
      </h1>
      <p className="text-[var(--color-brand-muted)] mb-8">
        {pageSubtitle}
      </p>

      {/* Filter Controls */}
      <div className="mb-8 pb-6 border-b border-[var(--color-brand)]/10">
        {/* Mobile filter toggle */}
        <button
          type="button"
          className="md:hidden flex items-center gap-2 text-sm uppercase tracking-wider text-[var(--color-brand)] mb-4"
          onClick={() => setFiltersOpen(!filtersOpen)}
        >
          Filters {hasActiveFilters && <span className="text-[var(--color-accent)]">•</span>}
          <span className="text-[var(--color-brand-muted)]">{filtersOpen ? '−' : '+'}</span>
        </button>

        {/* Filters (always visible on desktop, toggle on mobile) */}
        <div className={`space-y-4 ${filtersOpen ? 'block' : 'hidden md:block'}`}>
          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            <span className="text-xs uppercase tracking-wider text-[var(--color-brand-muted)] self-center mr-2">
              Category:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => updateParam('category', cat.value)}
                className={`text-sm px-3 py-1 rounded-full transition-colors ${
                  (category || '') === cat.value
                    ? 'bg-[var(--color-brand)] text-white'
                    : 'bg-[var(--color-brand)]/5 text-[var(--color-brand)] hover:bg-[var(--color-brand)]/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Price filter */}
          <div className="flex flex-wrap gap-2">
            <span className="text-xs uppercase tracking-wider text-[var(--color-brand-muted)] self-center mr-2">
              Price:
            </span>
            {PRICE_RANGES.map((range) => (
              <button
                key={range.value}
                type="button"
                onClick={() => updateParam('price', range.value)}
                className={`text-sm px-3 py-1 rounded-full transition-colors ${
                  (priceRange || '') === range.value
                    ? 'bg-[var(--color-brand)] text-white'
                    : 'bg-[var(--color-brand)]/5 text-[var(--color-brand)] hover:bg-[var(--color-brand)]/10'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs uppercase tracking-wider text-[var(--color-brand-muted)] mr-2">
              Sort:
            </span>
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="text-sm px-3 py-1.5 rounded border border-[var(--color-brand)]/20 bg-[var(--color-cream)] text-[var(--color-brand)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto text-sm text-[var(--color-accent)] hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-[var(--color-brand-muted)] mb-6">
        {loading ? 'Loading...' : `${products.length} product${products.length !== 1 ? 's' : ''}`}
      </p>

      {/* Product grid */}
      {loading ? (
        <ProductGridSkeleton count={8} />
      ) : products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className="text-center py-16">
          <p className="text-[var(--color-brand-muted)] mb-4">No products found</p>
          <button
            type="button"
            onClick={clearFilters}
            className="text-[var(--color-accent)] hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
