import type { NavItem } from '~/types'

/** Üst menü — CMS benzeri sabit yapı (API'ye bağlı değil, böylece statik sayfalar API olmadan üretilebilir) */
export const mainNav: NavItem[] = [
  { label: 'Shop', to: '/shop/women', children: [
    { label: 'Shoulder Bags', to: '/shop/women-bags' }, { label: 'Crossbody Bags', to: '/shop/women-crossbody' },
    { label: 'Wallets & Wristlets', to: '/shop/women-wallets' }, { label: 'Shoes', to: '/shop/women-shoes' },
    { label: 'Ready-to-Wear', to: '/shop/women-clothing' }, { label: 'Accessories', to: '/shop/women-accessories' },
    { label: "Men's Bags", to: '/shop/men-bags' }, { label: "Men's Shoes", to: '/shop/men-shoes' },
    { label: "Men's Ready-to-Wear", to: '/shop/men-clothing' }, { label: 'Fragrance', to: '/shop/fragrance' },
    { label: 'New Arrivals', to: '/campaign/new-arrivals' }, { label: 'Gifts Under £150', to: '/shop/gifts-under-150' },
  ] },
  { label: 'Shoulder Bags', to: '/shop/women-bags' },
  { label: 'Tabby', to: '/brand/tabby' },
  { label: 'Stores', to: '/stores' },
  { label: 'Contact', to: '/contact' },
]

/** Koleksiyonlar (mega menünün ikinci sütunu) */
export const collectionNav: NavItem[] = [
  { label: 'Tabby', to: '/brand/tabby' }, { label: 'Brooklyn', to: '/brand/brooklyn' }, { label: 'Chelsea', to: '/brand/chelsea' },
  { label: 'Jet', to: '/brand/jet' }, { label: 'Rowan', to: '/brand/rowan' }, { label: 'Coach Originals', to: '/brand/coach-originals' },
  { label: 'Coachtopia', to: '/brand/coachtopia' }, { label: 'Charter', to: '/brand/charter' }, { label: 'Signature', to: '/brand/signature' },
]

export const footerNav: NavItem[] = [
  { label: 'Shop', to: '/shop/women', children: [
    { label: 'All products', to: '/shop/women' }, { label: 'Shoulder bags', to: '/shop/women-bags' },
    { label: 'Crossbody bags', to: '/shop/women-crossbody' }, { label: 'Tabby collection', to: '/brand/tabby' },
  ] },
  { label: 'Help', to: '/help', children: [
    { label: 'Contact us', to: '/contact' }, { label: 'Store locator', to: '/stores' }, { label: 'My account', to: '/account' },
    { label: 'Help & FAQs', to: '/help' }, { label: 'Returns', to: '/returns' },
  ] },
]

export const accountNav: NavItem[] = [
  { label: 'My Profile', to: '/account' },
  { label: 'My Orders', to: '/account/orders' },
  { label: 'Addresses', to: '/account/addresses' },
  { label: 'Wishlist', to: '/account/favorites' },
  { label: 'My Reviews', to: '/account/reviews' },
]

export const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
] as const
