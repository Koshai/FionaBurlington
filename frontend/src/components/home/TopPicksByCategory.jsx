import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { fetchTopByCategory } from '../../services/products';
import { FALLBACK_IMAGE } from '../../lib/imageUrls';

const CATEGORIES = ['dresses', 'clothing', 'shoes', 'accessories'];

function categoryLabel(cat) {
  return cat.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function TopPicksByCategory() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    fetchTopByCategory(CATEGORIES)
      .then((data) => setProducts(data.products ?? data ?? []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    const price = product.salePrice ?? product.price;
    addItem({ productId: product.id, quantity: 1, price, name: product.name });
  };

  if (loading) {
    return (
      <section className="w-full" aria-label="Top picks by category (loading)">
        <div className="grid grid-cols-2 grid-rows-2 gap-0 w-full">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-[4/5] min-h-[240px] bg-[var(--color-brand)]/10 animate-pulse" />
          ))}
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section className="w-full" aria-label="Top picks by category">
      <div className="grid grid-cols-2 grid-rows-2 gap-0 w-full">
        {products.slice(0, 4).map((product) => {
          const slug = product.slug ?? product.id;
          const categoryName = product.category_label ?? categoryLabel(product.category ?? '');
          const imageUrl = product.imageUrl ?? product.images?.[0] ?? FALLBACK_IMAGE;

          return (
            <div key={product.id} className="relative aspect-[4/5] min-h-[240px] overflow-hidden group">
              <Link to={`/product/${slug}`} className="block absolute inset-0 z-0">
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
                />
                <div className="absolute inset-0 bg-[var(--color-brand)]/20 group-hover:bg-[var(--color-brand)]/30 transition-colors" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center pointer-events-none">
                  <span className="text-white font-medium text-lg md:text-xl uppercase tracking-wider drop-shadow-md">
                    {categoryName}
                  </span>
                  <span className="text-white/90 text-sm mt-1 drop-shadow-md">{product.name}</span>
                </div>
              </Link>
              <button
                type="button"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAdd(e, product); }}
                className="absolute bottom-4 right-4 z-10 w-10 h-10 rounded-full bg-[var(--color-cream)] text-[var(--color-brand)] flex items-center justify-center text-2xl font-light hover:bg-[var(--color-accent)] hover:text-white transition-colors shadow-md"
                aria-label={`Add ${product.name} to bag`}
              >
                +
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
