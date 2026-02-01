import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductGrid } from '../components/product/ProductGrid';
import { CategoryTiles } from '../components/home/CategoryTiles';
import { TopPicksByCategory } from '../components/home/TopPicksByCategory';
import { fetchFeaturedProducts, fetchMostLoved } from '../services/products';
import { config } from '../lib/config';
import { HERO_POSTER } from '../lib/imageUrls';

// Sample hero video – fits viewport like Hobbs. Replace with your own MP4 for production.
const HERO_VIDEO_SRC = 'https://www.w3schools.com/html/mov_bbb.mp4';

export function HomePage() {
  const [products, setProducts] = useState([]);
  const [mostLoved, setMostLoved] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mostLovedLoading, setMostLovedLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts(8)
      .then((data) => setProducts(data.products ?? data ?? []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchMostLoved({ limit: 12 })
      .then((data) => setMostLoved(data.products ?? data ?? []))
      .catch(() => setMostLoved([]))
      .finally(() => setMostLovedLoading(false));
  }, []);

  return (
    <div>
      {/* Hero with video – full viewport width, fits window like Hobbs */}
      <section className="relative w-full aspect-[16/9] md:aspect-[21/9] min-h-[320px] max-h-[85vh] overflow-hidden bg-[var(--color-brand)]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster={HERO_POSTER}
        >
          <source src={HERO_VIDEO_SRC} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-2xl">
            <p className="text-sm uppercase tracking-[0.2em] text-white/90 mb-2">New Arrivals</p>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-4">Revive Your Style</h1>
            <p className="text-lg text-white/90 mb-8">
              Discover our latest collection. Timeless pieces for the modern lifestyle.
            </p>
            <Link
              to="/shop"
              className="inline-block px-8 py-3 bg-white text-[var(--color-brand)] font-medium tracking-wider uppercase hover:bg-white/90 transition-colors"
            >
              Shop New Arrivals
            </Link>
          </div>
        </div>
      </section>

      {/* Marquee / promo strip */}
      <section className="bg-[var(--color-brand)] text-white py-3 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap text-sm uppercase tracking-wider">
          <span className="inline-block mr-16">20% Off Your First Order *</span>
          <span className="inline-block mr-16">Free Shipping on Orders Over $150</span>
          <span className="inline-block mr-16">20% Off Your First Order *</span>
          <span className="inline-block mr-16">Free Shipping on Orders Over $150</span>
        </div>
      </section>

      {/* Category tiles – Hobbs-style tiled clickable images */}
      <CategoryTiles />

      {/* Top pick per category – 2x2 big tiles, category name + plus to add */}
      <TopPicksByCategory />

      {/* Most Loved – Hobbs “most loved styles” = like count */}
      {mostLoved.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 border-t border-[var(--color-brand)]/5">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)]">Most Loved</h2>
            <Link to="/shop?sort=most-loved" className="text-sm uppercase tracking-wider text-[var(--color-accent)] hover:underline">
              View All
            </Link>
          </div>
          {mostLovedLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-[var(--color-brand)]/10 animate-pulse rounded" />
              ))}
            </div>
          ) : (
            <ProductGrid products={mostLoved} />
          )}
        </section>
      )}

      {/* Featured / Well Dressed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="flex items-end justify-between mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)]">Well Dressed</h2>
          <Link to="/shop" className="text-sm uppercase tracking-wider text-[var(--color-accent)] hover:underline">
            View All
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-[var(--color-brand)]/10 animate-pulse rounded" />
            ))}
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </section>

      {/* Brand statement */}
      <section className="bg-[var(--color-cream)] border-t border-[var(--color-brand)]/10 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-semibold text-[var(--color-brand)] mb-4">
            {config.siteName}
          </h2>
          <p className="text-[var(--color-brand-muted)]">
            A lifestyle brand built on quality, elegance, and timeless design. We believe in pieces that last.
          </p>
        </div>
      </section>
    </div>
  );
}
