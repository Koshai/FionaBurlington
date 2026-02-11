/**
 * Custom hook for product search.
 */
import { useState, useCallback } from 'react';
import { api } from '../services/api';

/**
 * Search products by query string.
 * Returns search function and results state.
 */
export function useSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = useCallback(async (searchQuery) => {
    const q = searchQuery.trim();
    setQuery(q);

    if (!q) {
      setResults([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await api.get(`/products/search?q=${encodeURIComponent(q)}`);
      setResults(data.products ?? data ?? []);
    } catch (err) {
      setError(err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setQuery('');
    setResults([]);
    setError(null);
  }, []);

  return {
    query,
    results,
    loading,
    error,
    search,
    clear,
  };
}
