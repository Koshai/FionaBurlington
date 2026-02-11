import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { config } from '../../lib/config';
import { NAV_IMAGES, FALLBACK_IMAGE } from '../../lib/imageUrls';
import { NAV_ITEMS, PROMO_MESSAGES } from '../../config';
import { searchProducts } from '../../services/products';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [megaOpen, setMegaOpen] = useState(null);
  const megaRef = useRef(null);
  const searchTimeoutRef = useRef(null);
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const { isAuthenticated, user } = useAuth();
  const { count: wishlistCount } = useWishlist();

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

  // Debounced search
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    setSearchLoading(true);
    searchTimeoutRef.current = setTimeout(async () => {
      try {
        const data = await searchProducts(searchQuery, 8);
        setSearchResults(data.products ?? data ?? []);
      } catch {
        setSearchResults([]);
      } finally {
        setSearchLoading(false);
      }
    }, 300);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
      setSearchResults([]);
    }
  };

  const handleProductClick = () => {
    setSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  const userName = user?.user_metadata?.full_name?.split(' ')[0] || 'Account';

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-cream)] border-b border-[var(--color-brand)]/10" ref={megaRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top bar */}
        <div className="hidden sm:block text-center py-2 text-sm text-[var(--color-brand-muted)] border-b border-[var(--color-brand)]/5">
          {PROMO_MESSAGES[0]}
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
              onClick={() => { setSearchOpen(!searchOpen); setMenuOpen(false); setSearchQuery(''); setSearchResults([]); }}
            >
              <span className="text-sm uppercase tracking-wider">Search</span>
            </button>
            <Link to="/account" className="hidden sm:block text-sm uppercase tracking-wider p-2">
              {isAuthenticated ? userName : 'Sign In'}
            </Link>
            <Link to="/wishlist" className="relative p-2 text-sm uppercase tracking-wider hidden sm:block">
              <span className={wishlistCount > 0 ? 'text-[var(--color-accent)]' : ''}>♡</span>
              {wishlistCount > 0 && <span className="absolute -top-0.5 -right-0.5 bg-[var(--color-accent)] text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">{wishlistCount}</span>}
            </Link>
            <Link to="/cart" className="relative p-2 text-sm uppercase tracking-wider">
              Bag {itemCount > 0 && <span className="absolute -top-0.5 -right-0.5 bg-[var(--color-accent)] text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">{itemCount}</span>}
            </Link>
          </div>
        </div>

        {/* Search bar with live results */}
        {searchOpen && (
          <div className="py-3 border-t border-[var(--color-brand)]/5 relative">
            <form onSubmit={handleSearchSubmit}>
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-[var(--color-brand)]/20 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] bg-[var(--color-cream)]"
                autoFocus
              />
            </form>

            {/* Search results dropdown */}
            {searchQuery.trim() && (
              <div className="absolute left-0 right-0 top-full bg-[var(--color-cream)] border border-[var(--color-brand)]/10 shadow-lg rounded-b z-50 max-h-96 overflow-y-auto">
                {searchLoading ? (
                  <div className="p-4 text-center text-sm text-[var(--color-brand-muted)]">
                    Searching...
                  </div>
                ) : searchResults.length > 0 ? (
                  <ul>
                    {searchResults.map((product) => (
                      <li key={product.id}>
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={handleProductClick}
                          className="flex items-center gap-3 p-3 hover:bg-[var(--color-peach)]/30 transition-colors"
                        >
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-12 h-16 object-cover rounded"
                            onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[var(--color-brand)] truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-[var(--color-brand-muted)]">
                              ${(product.salePrice ?? product.price).toFixed(2)}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                    <li className="border-t border-[var(--color-brand)]/10">
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full p-3 text-sm text-center text-[var(--color-accent)] hover:bg-[var(--color-peach)]/30"
                      >
                        View all results for "{searchQuery}"
                      </button>
                    </li>
                  </ul>
                ) : (
                  <div className="p-4 text-center text-sm text-[var(--color-brand-muted)]">
                    No products found
                  </div>
                )}
              </div>
            )}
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
