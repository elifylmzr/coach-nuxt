/**
 * Merkezi tip tanımları. Hem Nuxt uygulaması hem Express API bu dosyayı kullanır.
 * Kural: açık `any` yok; bilinmeyen veri `unknown` olarak alınıp daraltılır.
 */

export type CurrencyCode = 'GBP'
/** Fiyatlar kuruş/peni cinsinden tamsayı tutulur (47500 = £475.00). */
export type Money = number

export type BagShape = 'tote' | 'shoulder' | 'crossbody' | 'wallet' | 'backpack' | 'mini' | 'shoe' | 'belt'

export interface ProductArt {
  shape: BagShape
  /** Ana renk (hex) */
  color: string
  /** Donanım/metal rengi (hex) */
  accent: string
}

export interface ProductVariant {
  id: string
  colorName: string
  colorHex: string
  accentHex: string
  inStock: boolean
  /** Bu renge ait fotoğraflar (ilk görsel liste görseli). Varyant seçilince galeri bunlara geçer. */
  images: string[]
}

export interface Product {
  id: string
  slug: string
  sku: string
  name: string
  brandSlug: string
  brandName: string
  categorySlug: string
  categoryPath: string[]
  price: Money
  compareAtPrice: Money | null
  currency: CurrencyCode
  material: string
  description: string
  details: string[]
  dimensions: string
  variants: ProductVariant[]
  /** Varsayılan varyantın fotoğrafları */
  images: string[]
  /** Fotoğraf yoksa kullanılan SVG çizim için şekil/renk bilgisi (yedek) */
  art: ProductArt
  rating: number
  reviewCount: number
  isNew: boolean
  isBestSeller: boolean
  campaignSlugs: string[]
  tags: string[]
  createdAt: string
}

export interface Category {
  slug: string
  name: string
  parentSlug: string | null
  description: string
  productCount?: number
}

export interface Brand {
  slug: string
  name: string
  tagline: string
  description: string
  heroColor: string
  productCount?: number
}

export interface Campaign {
  slug: string
  title: string
  subtitle: string
  discountLabel: string
  endsAt: string
  heroColor: string
}

export interface Banner {
  id: string
  eyebrow: string
  title: string
  text: string
  ctaLabel: string
  ctaTo: string
  background: string
  foreground: string
  image: string
  /** Görselin köşesindeki etiket (ör. ürün adı) */
  caption: string
}

export interface SeedReview {
  id: string
  productId: string
  author: string
  rating: number
  title: string
  body: string
  createdAt: string
}

/** Firestore `reviews` koleksiyonundaki kullanıcı yorumu */
export interface UserReview extends SeedReview {
  userId: string
}

export interface ShopLocation {
  id: string
  name: string
  city: string
  address: string
  phone: string
  hours: string
}

export interface FaqItem {
  id: string
  group: string
  question: string
  answer: string
}

export interface ShippingMethod {
  id: string
  name: string
  description: string
  price: Money
  freeOver: Money | null
}

/* ---------- API sözleşmeleri ---------- */

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating'

export interface ProductQuery {
  q?: string
  category?: string
  brand?: string
  campaign?: string
  /** Kategori içinde alt kategori filtresi */
  style?: string
  color?: string
  material?: string
  minPrice?: number
  maxPrice?: number
  onSale?: boolean
  sort?: SortOption
  page?: number
  limit?: number
}

export interface FacetValue {
  value: string
  label: string
  count: number
}

export interface ProductFacets {
  /** Alt kategoriler (STYLE) */
  styles: FacetValue[]
  colors: FacetValue[]
  materials: FacetValue[]
  /** Koleksiyonlar (COLLECTION) — value = slug */
  brands: FacetValue[]
  priceRange: { min: Money; max: Money }
}

export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiSuccess<T> {
  ok: true
  data: T
}

export interface ApiError {
  ok: false
  error: { code: string; message: string; status: number }
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError

export interface ProductListResult {
  items: Product[]
  pagination: Pagination
  facets: ProductFacets
}

export interface SearchSuggestion {
  type: 'product' | 'category' | 'brand'
  label: string
  to: string
}

/* ---------- Kullanıcıya özel veri (Firebase) ---------- */

export interface User {
  uid: string
  email: string
  firstName: string
  lastName: string
  phone: string
  marketingOptIn: boolean
  createdAt: string
}

export interface Address {
  id: string
  label: string
  firstName: string
  lastName: string
  line1: string
  line2: string
  city: string
  postcode: string
  country: string
  phone: string
  isDefault: boolean
}

export interface CartItem {
  productId: string
  variantId: string
  name: string
  colorName: string
  price: Money
  quantity: number
  image: string
  art: ProductArt
}

export interface Cart {
  items: CartItem[]
  promoCode: string | null
  updatedAt: string
}

export type PaymentMethod = 'card' | 'paypal' | 'klarna'

export interface PaymentInfo {
  method: PaymentMethod
  cardHolder: string
  /** Yalnızca son 4 hane saklanır; ödeme simülasyondur. */
  cardLast4: string
}

export type OrderStatus = 'placed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderTotals {
  subtotal: Money
  discount: Money
  shipping: Money
  total: Money
}

export interface Order {
  id: string
  userId: string | null
  email: string
  items: CartItem[]
  address: Omit<Address, 'id' | 'isDefault' | 'label'>
  shippingMethodId: string
  payment: PaymentInfo
  totals: OrderTotals
  promoCode: string | null
  status: OrderStatus
  createdAt: string
}

export type CheckoutStep = 'address' | 'shipping' | 'payment'

/* ---------- Arayüz ---------- */

export type ToastKind = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  kind: ToastKind
  message: string
}

export type ModalName = 'login' | 'quickView' | 'address' | null
export type DrawerName = 'miniCart' | 'mobileMenu' | 'filters' | null

export interface NavItem {
  label: string
  to: string
  children?: NavItem[]
}

export type ValidationRule = (value: string) => string | true

export type IconName = 'search' | 'bag' | 'user' | 'heart' | 'heart-filled' | 'menu' | 'close' | 'chevron-right' | 'chevron-left' | 'chevron-down' | 'plus' | 'minus' | 'filter' | 'check' | 'pin' | 'eye' | 'trash' | 'truck' | 'info'
