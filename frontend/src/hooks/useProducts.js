/**
 * Custom hooks for product data fetching.
 */
import { useState, useEffect, useCallback } from 'react';
import { fetchProducts, fetchProductById, fetchFeaturedProducts, fetchMostLoved, fetchTopByCategory } from '../services/products';

/**
 * Fetch products with optional filters.
 * @param {Object} options - { category, sort, limit }
 */
export function useProducts({ category = '', sort = '', limit } = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(() => {
    setLoading(true);
    setError(null);

    const params = {};
    if (category) params.category = category;
    if (limit) params.limit = limit;

    const fetcher = sort === 'most-loved'
      ? fetchMostLoved(params)
      : fetchProducts(params);

    fetcher
      .then((data) => setProducts(data.products ?? data ?? []))
      .catch((err) => {
        setError(err);
        setProducts([]);
      })
      .finally(() => setLoading(false));
  }, [category, sort, limit]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { products, loading, error, refetch };
}

/**
 * Fetch a single product by ID or slug.
 * @param {string} idOrSlug
 */
export function useProduct(idOrSlug) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!idOrSlug) return;
    setLoading(true);
    setError(null);

    fetchProductById(idOrSlug)
      .then((data) => setProduct(data.product ?? data))
      .catch((err) => {
        setError(err);
        setProduct(null);
      })
      .finally(() => setLoading(false));
  }, [idOrSlug]);

  return { product, loading, error };
}

/**
 * Fetch featured products.
 * @param {number} limit
 */
export function useFeaturedProducts(limit = 8) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts(limit)
      .then((data) => setProducts(data.products ?? data ?? []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [limit]);

  return { products, loading };
}

/**
 * Fetch most loved products.
 * @param {Object} options - { limit, category }
 */
export function useMostLoved({ limit = 12, category } = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = { limit };
    if (category) params.category = category;

    fetchMostLoved(params)
      .then((data) => setProducts(data.products ?? data ?? []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [limit, category]);

  return { products, loading };
}

/**
 * Fetch top product per category (for spotlight tiles).
 * @param {string[]} categories
 */
export function useTopByCategory(categories = ['dresses', 'clothing', 'shoes', 'accessories']) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopByCategory(categories)
      .then((data) => setProducts(data.products ?? data ?? []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [categories.join(',')]);

  return { products, loading };
}
