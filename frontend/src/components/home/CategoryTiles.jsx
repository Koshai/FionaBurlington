import { Link } from 'react-router-dom';
import { CATEGORY_IMAGES, FALLBACK_IMAGE } from '../../lib/imageUrls';

/**
 * Hobbs-style tiled clickable category images.
 * Each tile: image + label, links to shop filtered by category.
 * Uses curated category images (no broken links); fallback on error.
 */
const CATEGORIES = [
  { slug: 'workwear', label: 'Workwear', to: '/shop?category=workwear' },
  { slug: 'occasion', label: 'Occasion', to: '/shop?category=occasion' },
  { slug: 'dresses', label: 'Dresses', to: '/shop?category=dresses' },
  { slug: 'clothing', label: 'Coats & Jackets', to: '/shop?category=clothing' },
  { slug: 'clothing', label: 'Trousers', to: '/shop?category=clothing' },
  { slug: 'clothing', label: 'Tops', to: '/shop?category=clothing' },
  { slug: 'shoes', label: 'Shoes', to: '/shop?category=shoes' },
  { slug: 'accessories', label: 'Accessories', to: '/shop?category=accessories' },
  { slug: 'sale', label: 'Sale', to: '/shop/sale' },
];

function getCategoryImageUrl(slug) {
  return CATEGORY_IMAGES[slug] || CATEGORY_IMAGES.clothing || FALLBACK_IMAGE;
}

export function CategoryTiles() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16" aria-label="Shop by category">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
        {CATEGORIES.map((cat) => (
          <Link
            key={`${cat.slug}-${cat.label}`}
            to={cat.to}
            className="group block relative aspect-[3/4] overflow-hidden rounded-sm bg-[var(--color-brand)]/5"
          >
            <img
              src={getCategoryImageUrl(cat.slug)}
              alt={cat.label}
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
            />
            <span className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/60 to-transparent">
              <span className="text-white font-medium text-sm md:text-base uppercase tracking-wider">
                {cat.label}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
