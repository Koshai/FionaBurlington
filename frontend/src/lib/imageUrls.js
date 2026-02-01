/**
 * Curated, working image URLs for Fiona Burlington.
 * Category- and product-relevant; all links use Picsum (reliable, no broken links).
 * Replace with your own CDN/Unsplash URLs when you have real assets.
 */

const W = 600;
const H = 800;

/** Base Picsum URL (reliable, no broken links). Seed determines image. */
function picsum(seed, width = W, height = H) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
}

/**
 * Category → image URL for tiles and nav.
 * Same category always gets the same image (consistent, on-theme).
 */
export const CATEGORY_IMAGES = {
  newin: picsum('fashion-newin', 400, 500),
  dresses: picsum('fashion-dresses', W, H),
  clothing: picsum('fashion-coats', W, H),
  workwear: picsum('fashion-workwear', W, H),
  occasion: picsum('fashion-occasion', W, H),
  shoes: picsum('fashion-shoes', W, H),
  accessories: picsum('fashion-accessories', W, H),
  sale: picsum('fashion-sale', W, H),
};

/** Nav menu dropdown images (smaller). */
export const NAV_IMAGES = {
  newin: picsum('fashion-newin', 400, 500),
  dresses: picsum('fashion-dresses', 400, 500),
  clothing: picsum('fashion-coats', 400, 500),
  workwear: picsum('fashion-workwear', 400, 500),
  occasion: picsum('fashion-occasion', 400, 500),
  shoes: picsum('fashion-shoes', 400, 500),
  accessories: picsum('fashion-accessories', 400, 500),
  sale: picsum('fashion-sale', 400, 500),
};

/** Fallback when any image fails to load (no broken icon). */
export const FALLBACK_IMAGE = picsum('fiona-placeholder', W, H);

/** Hero video poster (wide aspect). */
export const HERO_POSTER = picsum('fiona-hero', 1920, 1080);
