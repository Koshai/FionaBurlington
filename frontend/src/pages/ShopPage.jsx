import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductGrid } from '../components/product/ProductGrid';
import { fetchProducts, fetchMostLoved } from '../services/products';

const categories = [
  { value: '', label: 'All' },
  { value: 'dresses', label: 'Dresses' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'workwear', label: 'Workwear' },
  { value: 'occasion', label: 'Occasion' },
  { value: 'shoes', label: 'Shoes' },
  { value: 'accessories', label: 'Accessories' },
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') ?? '';
  const sort = searchParams.get('sort') ?? '';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    if (sort === 'most-loved') {
      const params = { limit: 60 };
      if (category) params.category = category;
      fetchMostLoved(params)
        .then((data) => setProducts(data.products ?? data ?? []))
        .catch(() => setProducts([]))
        .finally(() => setLoading(false));
    } else {
      const params = {};
      if (category) params.category = category;
      fetchProducts(params)
        .then((data) => setProducts(data.products ?? data ?? []))
        .catch(() => setProducts([]))
        .finally(() => setLoading(false));
    }
  }, [category, sort]);

  const handleCategoryChange = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set('category', value);
    else next.delete('category');
    setSearchParams(next);
  };

  const isSale = window.location.pathname.toLowerCase().includes('sale');
  const isMostLoved = sort === 'most-loved';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-semibold text-[var(--color-brand)] mb-2">
        {isMostLoved ? 'Most Loved' : isSale ? 'Sale' : 'Shop'}
      </h1>
      <p className="text-[var(--color-brand-muted)] mb-8">
        {isMostLoved ? 'Our most loved styles by you.' : isSale ? 'Extra savings on selected styles.' : 'Discover our collection.'}
      </p>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-8 pb-6 border-b border-[var(--color-brand)]/10">
        {sort === 'most-loved' && (
          <span className="text-sm uppercase tracking-wider text-[var(--color-accent)] font-semibold mr-2">
            Sorted by likes
          </span>
        )}
        {categories.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => handleCategoryChange(cat.value)}
            className={`text-sm uppercase tracking-wider transition-colors ${
              (category || '') === cat.value
                ? 'text-[var(--color-brand)] font-semibold border-b-2 border-[var(--color-brand)] pb-1'
                : 'text-[var(--color-brand-muted)] hover:text-[var(--color-brand)]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-[var(--color-brand)]/10 animate-pulse rounded" />
          ))}
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}
