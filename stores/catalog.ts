import { defineStore } from 'pinia'
import type { Brand, Category, Product } from '~/types'

/** Sık kullanılan katalog verisi için önbellek + son görüntülenen ürünler */
export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const recentlyViewed = ref<Pick<Product, 'id' | 'name' | 'price' | 'compareAtPrice' | 'art' | 'images' | 'brandName' | 'rating' | 'reviewCount' | 'isNew' | 'isBestSeller' | 'variants'>[]>([])

  const categoryBySlug = (slug: string): Category | undefined => categories.value.find((c) => c.slug === slug)
  const childrenOf = (slug: string): Category[] => categories.value.filter((c) => c.parentSlug === slug)

  const ensureCategories = async (): Promise<Category[]> => {
    if (!categories.value.length) categories.value = await apiFetch<Category[]>('/categories')
    return categories.value
  }
  const ensureBrands = async (): Promise<Brand[]> => {
    if (!brands.value.length) brands.value = await apiFetch<Brand[]>('/brands')
    return brands.value
  }
  const markViewed = (p: Product): void => {
    const { id, name, price, compareAtPrice, art, images, brandName, rating, reviewCount, isNew, isBestSeller, variants } = p
    recentlyViewed.value = [{ id, name, price, compareAtPrice, art, images, brandName, rating, reviewCount, isNew, isBestSeller, variants }, ...recentlyViewed.value.filter((x) => x.id !== p.id)].slice(0, 8)
  }

  return { categories, brands, recentlyViewed, categoryBySlug, childrenOf, ensureCategories, ensureBrands, markViewed }
})
