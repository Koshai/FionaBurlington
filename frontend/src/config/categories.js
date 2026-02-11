/**
 * Product categories configuration.
 * Single source of truth for category filters across the app.
 */

export const CATEGORIES = [
  { value: '', label: 'All' },
  { value: 'dresses', label: 'Dresses' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'workwear', label: 'Workwear' },
  { value: 'occasion', label: 'Occasion' },
  { value: 'shoes', label: 'Shoes' },
  { value: 'accessories', label: 'Accessories' },
];

/** Category values only (for API calls, validation) */
export const CATEGORY_VALUES = CATEGORIES
  .filter((c) => c.value)
  .map((c) => c.value);

/** Default categories for homepage spotlight tiles */
export const SPOTLIGHT_CATEGORIES = ['dresses', 'clothing', 'shoes', 'accessories'];
