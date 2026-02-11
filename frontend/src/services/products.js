import { api } from './api';

export async function fetchProducts(params = {}) {
  const search = new URLSearchParams(params).toString();
  const path = search ? `/products?${search}` : '/products';
  return api.get(path);
}

export async function fetchProductById(id) {
  return api.get(`/products/${id}`);
}

export async function fetchFeaturedProducts(limit = 8) {
  return api.get(`/products/featured?limit=${limit}`);
}

export async function fetchMostLoved(params = {}) {
  const search = new URLSearchParams(params).toString();
  const path = search ? `/products/most-loved?${search}` : '/products/most-loved';
  return api.get(path);
}

/** One most-liked product per category (for 2x2 spotlight tiles). */
export async function fetchTopByCategory(categories = ['dresses', 'clothing', 'shoes', 'accessories']) {
  const params = { categories: categories.join(',') };
  const path = `/products/top-by-category?${new URLSearchParams(params)}`;
  return api.get(path);
}

/** Search products by query string. */
export async function searchProducts(query, limit = 20) {
  const params = { q: query, limit };
  const path = `/products/search?${new URLSearchParams(params)}`;
  return api.get(path);
}
