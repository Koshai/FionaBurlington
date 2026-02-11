/**
 * Track and retrieve recently viewed products.
 * Persisted to localStorage, max 12 items.
 */
import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'fiona-burlington-recently-viewed';
const MAX_ITEMS = 12;

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function save(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

export function useRecentlyViewed() {
  const [items, setItems] = useState(() => load());

  // Persist on change
  useEffect(() => {
    save(items);
  }, [items]);

  const addViewed = useCallback((product) => {
    if (!product?.id) return;
    setItems((prev) => {
      // Remove if already exists (will re-add at front)
      const filtered = prev.filter((p) => p.id !== product.id);
      const entry = {
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        salePrice: product.salePrice,
        imageUrl: product.imageUrl,
        category: product.category,
        viewedAt: Date.now(),
      };
      return [entry, ...filtered].slice(0, MAX_ITEMS);
    });
  }, []);

  const clearViewed = useCallback(() => {
    setItems([]);
  }, []);

  return { items, addViewed, clearViewed };
}
