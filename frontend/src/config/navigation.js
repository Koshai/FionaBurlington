/**
 * Navigation configuration for Fiona Burlington.
 * Centralized NAV_ITEMS for Header mega menu.
 */

export const NAV_ITEMS = [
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
