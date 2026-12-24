/** Yerel JSON dosyalarını belleğe yükler (katalog salt okunurdur). */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  Product, Category, Brand, Campaign, Banner, SeedReview, ShopLocation, FaqItem, ShippingMethod,
} from '../../types/index'

const dataDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')
const load = <T>(file: string): T => JSON.parse(readFileSync(join(dataDir, file), 'utf8')) as T

export const db = {
  products: load<Product[]>('products.json'),
  categories: load<Category[]>('categories.json'),
  brands: load<Brand[]>('brands.json'),
  campaigns: load<Campaign[]>('campaigns.json'),
  banners: load<Banner[]>('banners.json'),
  reviews: load<SeedReview[]>('reviews.json'),
  stores: load<ShopLocation[]>('stores.json'),
  faq: load<FaqItem[]>('faq.json'),
  shipping: load<ShippingMethod[]>('shipping-methods.json'),
}
