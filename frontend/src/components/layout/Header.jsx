import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { config } from '../../lib/config';
import { NAV_IMAGES, FALLBACK_IMAGE } from '../../lib/imageUrls';

/**
 * Hobbs-style mega menu with optional images in dropdowns.
 * Images from lib/imageUrls (curated, no broken links).
 */
const NAV_ITEMS = [
  {
    label: 'New In',
    to: '/shop',
    imageKey: 'newin',
    imageLabel: 'New Arrivals',
    children: [
      { label: 'Shop All New In', to: '/shop' },
      { label: 'New In Clothing', to: '/shop?category=clothing' },
      { label: 'New In Coats & Jackets', to: '/shop?category=clothing' },
      { label: 'New In Dresses', to: '/shop?category=dresses' },
      { label: 'New In Tops', to: '/shop?category=clothing' },
      { label: 'New In Shoes & Boots', to: '/shop?category=shoes' },
      { label: 'New In Accessories', to: '/shop?category=accessories' },
    ],
  },
  {
    label: 'Dresses',
    to: '/shop?category=dresses',
    imageKey: 'dresses',
    imageLabel: 'Dresses',
    children: [
      { label: 'Shop All Dresses', to: '/shop?category=dresses' },
      { label: 'Wedding Guest', to: '/shop?category=occasion' },
      { label: 'Occasion Dresses', to: '/shop?category=occasion' },
      { label: 'Work Dresses', to: '/shop?category=workwear' },
      { label: 'Midi Dresses', to: '/shop?category=dresses' },
      { label: 'Maxi Dresses', to: '/shop?category=dresses' },
    ],
  },
  {
    label: 'Clothing',
    to: '/shop?category=clothing',
    imageKey: 'clothing',
    imageLabel: 'Coats & Jackets',
    children: [
      { label: 'Shop All Clothing', to: '/shop?category=clothing' },
      { label: 'Coats & Jackets', to: '/shop?category=clothing' },
      { label: 'Cardigans & Sweaters', to: '/shop?category=clothing' },
      { label: 'Tops', to: '/shop?category=clothing' },
      { label: 'Trousers & Jeans', to: '/shop?category=clothing' },
      { label: 'Skirts', to: '/shop?category=clothing' },
    ],
  },
  {
    label: 'Workwear',
    to: '/shop?category=workwear',
    imageKey: 'workwear',
    imageLabel: 'Workwear',
    children: [
      { label: 'All Workwear', to: '/shop?category=workwear' },
      { label: 'Suits & Co-ords', to: '/shop?category=workwear' },
      { label: 'Work Shoes', to: '/shop?category=shoes' },
    ],
  },
  {
    label: 'Occasion',
    to: '/shop?category=occasion',
    imageKey: 'occasion',
    imageLabel: 'Wedding Guest',
    children: [
      { label: 'Wedding Guest', to: '/shop?category=occasion' },
      { label: 'Occasion Dresses', to: '/shop?category=occasion' },
      { label: 'Cocktail & Party', to: '/shop?category=occasion' },
    ],
  },
  {
    label: 'Shoes',
    to: '/shop?category=shoes',
    imageKey: 'shoes',
    imageLabel: 'Shoes',
    children: [
      { label: 'Shop All Shoes', to: '/shop?category=shoes' },
      { label: 'Boots', to: '/shop?category=shoes' },
      { label: 'Heels', to: '/shop?category=shoes' },
      { label: 'Flats', to: '/shop?category=shoes' },
    ],
  },
  {
    label: 'Accessories',
    to: '/shop?category=accessories',
    imageKey: 'accessories',
    imageLabel: 'Accessories',
    children: [
      { label: 'Shop All Accessories', to: '/shop?category=accessories' },
      { label: 'Bags & Purses', to: '/shop?category=accessories' },
      { label: 'Scarves', to: '/shop?category=accessories' },
      { label: 'Jewelry', to: '/shop?category=accessories' },
    ],
  },
  {
    label: 'Sale',
    to: '/shop/sale',
    imageKey: 'sale',
    imageLabel: 'Sale',
    children: [
      { label: 'All Sale', to: '/shop/sale' },
      { label: 'Sale Dresses', to: '/shop/sale?category=dresses' },
      { label: 'Sale Clothing', to: '/shop/sale?category=clothing' },
    ],
  },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [megaOpen, setMegaOpen] = useState(null);
  const megaRef = useRef(null);
  const { itemCount } = useCart();

  // Close mega menu when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (megaRef.current && !megaRef.current.contains(e.target)) {
        setMegaOpen(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-cream)] border-b border-[var(--color-brand)]/10" ref={megaRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top bar */}
        <div className="hidden sm:block text-center py-2 text-sm text-[var(--color-brand-muted)] border-b border-[var(--color-brand)]/5">
          20% Off Your First Order *
        </div>

        {/* Main header: logo first, then menu, then search/bag */}
        <div className="flex items-center gap-4 md:gap-6 h-16 md:h-20">
          {/* Logo first (left) */}
          <Link to="/" className="text-xl md:text-2xl font-semibold tracking-tight text-[var(--color-brand)] shrink-0">
            {config.siteName}
          </Link>

          {/* Desktop: expandable nav (after logo) */}
          <nav className="hidden md:flex items-center gap-1 flex-1 min-w-0" aria-label="Main navigation">
            {NAV_ITEMS.map((item, index) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setMegaOpen(index)}
                onMouseLeave={() => setMegaOpen(null)}
              >
                {item.children?.length ? (
                  <>
                    <button
                      type="button"
                      className="px-3 py-2 text-sm uppercase tracking-wider text-[var(--color-brand)] hover:text-[var(--color-accent)] transition-colors"
                      aria-expanded={megaOpen === index}
                      aria-haspopup="true"
                      onClick={() => setMegaOpen(megaOpen === index ? null : index)}
                    >
                      {item.label}
                    </button>
                    {megaOpen === index && (
                      <div className="absolute left-0 top-full pt-0 flex bg-[var(--color-cream)] border border-[var(--color-brand)]/10 shadow-lg rounded-b overflow-hidden min-w-[320px] max-w-[480px]">
                        {item.imageKey && NAV_IMAGES[item.imageKey] && (
                          <Link
                            to={item.to}
                            className="relative shrink-0 w-40 md:w-44 aspect-[4/5] block overflow-hidden bg-[var(--color-brand)]/5"
                            onClick={() => setMegaOpen(null)}
                          >
                            <img
                              src={NAV_IMAGES[item.imageKey]}
                              alt={item.imageLabel || item.label}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                              onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
                            />
                            {item.imageLabel && (
                              <span className="absolute bottom-0 left-0 right-0 py-2 px-3 text-xs font-medium uppercase tracking-wider text-white bg-[var(--color-brand)]/80">
                                {item.imageLabel}
                              </span>
                            )}
                          </Link>
                        )}
                        <ul className={`py-2 ${item.imageKey ? 'min-w-[180px]' : ''} flex-1`}>
                          {item.children.map((child) => (
                            <li key={child.to + child.label}>
                              <Link
                                to={child.to}
                                className="block px-4 py-2 text-sm text-[var(--color-brand)] hover:bg-[var(--color-peach)]/30 hover:text-[var(--color-accent)]"
                                onClick={() => setMegaOpen(null)}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.to}
                    className="block px-3 py-2 text-sm uppercase tracking-wider text-[var(--color-brand)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile menu button (after logo on small screens) */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="md:hidden p-2 ml-auto shrink-0"
            onClick={() => { setMenuOpen(!menuOpen); setMegaOpen(null); }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider">Menu</span>
          </button>

          {/* Search, Sign In, Bag (right) */}
          <div className="flex items-center gap-2 shrink-0 ml-auto md:ml-0">
            <button
              type="button"
              aria-label="Search"
              className="p-2"
              onClick={() => { setSearchOpen(!searchOpen); setMenuOpen(false); }}
            >
              <span className="text-sm uppercase tracking-wider">Search</span>
            </button>
            <Link to="/account" className="hidden sm:block text-sm uppercase tracking-wider p-2">
              Sign In
            </Link>
            <Link to="/cart" className="relative p-2 text-sm uppercase tracking-wider">
              Bag {itemCount > 0 && <span className="absolute -top-0.5 -right-0.5 bg-[var(--color-accent)] text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">{itemCount}</span>}
            </Link>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="py-3 border-t border-[var(--color-brand)]/5">
            <input
              type="search"
              placeholder="Search products..."
              className="w-full px-4 py-2 border border-[var(--color-brand)]/20 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] bg-[var(--color-cream)]"
              autoFocus
            />
          </div>
        )}

        {/* Mobile: expandable menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-[var(--color-brand)]/10">
            <ul className="space-y-0">
              {NAV_ITEMS.map((item, index) => (
                <li key={item.label}>
                  {item.children?.length ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between py-3 text-sm uppercase tracking-wider text-[var(--color-brand)]"
                        onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                        aria-expanded={expandedIndex === index}
                      >
                        {item.label}
                        <span className="text-[var(--color-brand-muted)]">{expandedIndex === index ? '−' : '+'}</span>
                      </button>
                      {expandedIndex === index && (
                        <ul className="pl-4 pb-2 space-y-1 border-l border-[var(--color-brand)]/10 ml-2">
                          {item.children.map((child) => (
                            <li key={child.to + child.label}>
                              <Link
                                to={child.to}
                                className="block py-2 text-sm text-[var(--color-brand-muted)] hover:text-[var(--color-brand)]"
                                onClick={() => { setMenuOpen(false); setExpandedIndex(null); }}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.to}
                      className="block py-3 text-sm uppercase tracking-wider"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
