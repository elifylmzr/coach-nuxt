/**
 * Katalog verisini üretir (deterministik — aynı tohumla hep aynı çıktı).
 * Temel 16 ürün öğrencinin orijinal projesindeki gerçek COACH UK ürünleridir (source-products.json:
 * ad, fiyat, puan, yorum sayısı, renk, stil numarası, açıklama). Katalog, gerçek COACH serileriyle
 * (Tabby, Brooklyn, Chelsea, Jet, Rowan, Coach Originals, Coachtopia, Charter …) 100+ ürüne tamamlanır.
 * Fotoğraflar prepare-images.py ile hazırlanan setlerden gelir (image-sets.json).
 * Çalıştırma: npm run api:seed
 */
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  Product, Category, Brand, Campaign, Banner, SeedReview, ShopLocation, FaqItem,
  ShippingMethod, BagShape, ProductVariant,
} from '../../types/index'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')
mkdirSync(out, { recursive: true })

let seed = 20261221
const rand = (): number => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296 }
const pick = <T>(arr: readonly T[]): T => arr[Math.floor(rand() * arr.length)] as T
const int = (min: number, max: number): number => Math.floor(rand() * (max - min + 1)) + min

const categories: Category[] = [
  { slug: 'women', name: 'Women', parentSlug: null, description: 'Bags, wallets, shoes, ready-to-wear and accessories for women.' },
  { slug: 'women-bags', name: 'Shoulder Bags', parentSlug: 'women', description: 'Shoulder bags, hobos and totes in signature COACH leathers.' },
  { slug: 'women-crossbody', name: 'Crossbody Bags', parentSlug: 'women', description: 'Hands-free crossbodies and chain bags.' },
  { slug: 'women-wallets', name: 'Wallets & Wristlets', parentSlug: 'women', description: 'Zip wallets, snap wallets and card cases.' },
  { slug: 'women-shoes', name: 'Shoes', parentSlug: 'women', description: 'Sneakers, booties and sandals.' },
  { slug: 'women-clothing', name: 'Ready-to-Wear', parentSlug: 'women', description: 'Denim, leather and everyday essentials.' },
  { slug: 'women-accessories', name: 'Accessories', parentSlug: 'women', description: 'Bag charms, hats and small treats.' },
  { slug: 'men', name: "Men's", parentSlug: null, description: 'Bags, sneakers and jackets for men.' },
  { slug: 'men-bags', name: 'Bags', parentSlug: 'men', description: 'Backpacks, totes and crossbodies.' },
  { slug: 'men-shoes', name: 'Shoes', parentSlug: 'men', description: 'Leather sneakers.' },
  { slug: 'men-clothing', name: 'Ready-to-Wear', parentSlug: 'men', description: 'Jackets in denim, suede and quilted nylon.' },
  { slug: 'fragrance', name: 'Fragrance', parentSlug: null, description: 'COACH eau de parfum and eau de toilette.' },
  { slug: 'gifts', name: 'Gifts', parentSlug: null, description: 'Gift ideas for every budget.' },
  { slug: 'gifts-under-150', name: 'Gifts Under £150', parentSlug: 'gifts', description: 'Small treats that still feel special.' },
]

/** “Marka” gereksinimi: tek markalı sitede COACH koleksiyonları marka olarak modellenir */
const brands: Brand[] = [
  { slug: 'tabby', name: 'Tabby', tagline: 'An icon, reimagined', description: 'Soft leather, signature hardware and a shape that has become a COACH signature.', heroColor: '#0a0a0a' },
  { slug: 'brooklyn', name: 'Brooklyn', tagline: 'The everyday hobo', description: 'Slouchy, roomy shoulder bags in soft pebbled leather.', heroColor: '#2b2622' },
  { slug: 'chelsea', name: 'Chelsea', tagline: 'Soft structure', description: 'Folded-flap shoulder bags with a clean, minimal line.', heroColor: '#3a3a36' },
  { slug: 'jet', name: 'Jet', tagline: 'Sleek and simple', description: 'A sculpted shoulder bag for day and night.', heroColor: '#1b1b1b' },
  { slug: 'rowan', name: 'Rowan', tagline: 'Modern satchels', description: 'Structured satchels with top handles and a detachable strap.', heroColor: '#5a3a28' },
  { slug: 'coach-originals', name: 'Coach Originals', tagline: 'From the archive', description: 'Archival COACH shapes in Signature canvas.', heroColor: '#6b4f3a' },
  { slug: 'coachtopia', name: 'Coachtopia', tagline: 'Circular craft', description: 'Bags made with recycled and reused materials.', heroColor: '#2f4a3a' },
  { slug: 'charter', name: 'Charter', tagline: "Men's essentials", description: 'Backpacks and totes built for the commute.', heroColor: '#1f1f1f' },
  { slug: 'signature', name: 'Signature', tagline: 'The COACH monogram', description: 'Wallets, shoes, ready-to-wear and fragrance.', heroColor: '#8a6d3b' },
]

const campaigns: Campaign[] = [
  { slug: 'winter-sale', title: 'Winter Sale', subtitle: 'Up to 30% off selected styles', discountLabel: 'Up to 30% off', endsAt: '2027-01-31T23:59:00Z', heroColor: '#7a1e1e' },
  { slug: 'gift-shop', title: 'The Gift Shop', subtitle: 'Find styles for everything the holidays bring', discountLabel: 'Complimentary gift wrap', endsAt: '2026-12-24T23:59:00Z', heroColor: '#24382c' },
  { slug: 'new-arrivals', title: 'New Arrivals', subtitle: 'New season · Autumn 2026', discountLabel: 'Just in', endsAt: '2027-03-01T00:00:00Z', heroColor: '#1d1d1d' },
  { slug: 'members-week', title: 'Members Week', subtitle: 'An extra 15% off with code COACH15', discountLabel: 'Extra 15%', endsAt: '2027-02-14T23:59:00Z', heroColor: '#3b3f6b' },
]

interface ImageSet { colorName: string; colorHex: string; images: string[] }
const sets = JSON.parse(readFileSync(join(out, 'image-sets.json'), 'utf8')) as Record<string, ImageSet>

/** Orijinal projeden gelen 16 gerçek ürün */
interface SourceProduct {
  id: string; sku: string; productCode: string; name: string; color: string; colorFamily: string; material: string
  price: number; compareAtPrice: number | null; collection: string; rating: { value: number; count: number }; description: string
}
const source = (JSON.parse(readFileSync(join(out, 'source-products.json'), 'utf8')) as { products: SourceProduct[] }).products

/** Renk adı → COACH tarzı donanım/renk etiketi */
const coachColor = (set: ImageSet, metal = 'Brass'): string =>
  set.colorName.startsWith('Signature') ? `${metal}/${set.colorName === 'Signature Brown' ? 'Brown Black' : 'Tan Rust'}` : `${metal}/${set.colorName}`

type Kind = 'bag' | 'wallet' | 'shoe' | 'clothing' | 'accessory' | 'fragrance'
interface Spec {
  id?: string; name: string; brand: string; cat: string; kind: Kind; price: number; sets: string[]
  material: string; code?: string; colorLabels?: string[]; rating?: [number, number]; description?: string; shape: BagShape; bestSeller?: boolean
}

/** Kaynak veride materyal yazımı tutarsız (LEATHER / Leather / Other) → tek biçim */
const normMaterial = (m: string): string => {
  const t = m.trim().toLowerCase()
  if (t === 'other' || t.includes('jacquard')) return 'Signature Jacquard'
  return t.replace(/\b\w/g, (c) => c.toUpperCase())
}

const fromSource = (code: string, sid: string, extra: string[] = [], extraLabels: string[] = [], shape: BagShape = 'shoulder', cat = 'women-bags', bestSeller = false): Spec => {
  const s = source.find((p) => p.productCode === code)
  if (!s) throw new Error(`missing ${code}`)
  return {
    id: s.id, name: s.name, brand: s.collection.toLowerCase(), cat, kind: 'bag', price: s.price, sets: [sid, ...extra],
    material: normMaterial(s.material), code: s.sku, colorLabels: [s.color, ...extraLabels], rating: [s.rating.value, s.rating.count],
    // Orijinal mağazadaki gibi: 500+ yorumlu ürünler “Bestseller”
    description: s.description, shape, bestSeller: bestSeller || s.rating.count >= 500,
  }
}

// --- Temel 16 ürün (+ ek renk varyantları) ---
const specs: Spec[] = [
  fromSource('CH857', 'tabby26-black', ['tabby26-chalk', 'tabby26-saddle', 'tabby-burgundy'], ['Brass/Chalk', 'Brass/Saddle', 'Brass/Burgundy'], 'shoulder', 'women-bags', true),
  fromSource('CY201', 'tabby20-b', ['tabby-denim'], ['Brass/Denim'], 'shoulder', 'women-bags', true),
  fromSource('CFR23', 'chelsea-26'),
  fromSource('CU068', 'brooklyn-28', ['hobo-black', 'hobo-burgundy'], ['Brass/Black Pebble', 'Brass/Burgundy'], 'shoulder', 'women-bags', true),
  fromSource('CBF14', 'chain-xbody', [], [], 'crossbody', 'women-crossbody'),
  fromSource('CM546', 'tabby20-a', ['tabby-cherry'], ['Pewter/Denim Cherry'], 'shoulder', 'women-bags', true),
  fromSource('CDS58', 'chelsea-30', ['chelsea-olive'], ['Brass/Olive']),
  fromSource('CAM16', 'jet'),
  fromSource('CP150', 'tabby26-quilt'),
  fromSource('CFQ99', 'soft-jacquard'),
  fromSource('CP149', 'tabby20-quilt'),
  fromSource('CU044', 'brooklyn-39', ['hobo-burgundy-2'], ['Brass/Burgundy']),
  fromSource('CBH23', 'chain-xbody-quilt', [], [], 'crossbody', 'women-crossbody'),
  fromSource('CDS61', 'chelsea-chain'),
  fromSource('CDZ34', 'tabby26-jacquard'),
  fromSource('CFT34', 'brooklyn-26'),
]

// --- Katalog tamamlama: gerçek COACH serileri ve ürün tipleri ---
const add = (brand: string, cat: string, kind: Kind, shape: BagShape, material: string, items: [string, number, string[]][]): void => {
  for (const [name, price, s] of items) specs.push({ name, brand, cat, kind, price: price * 100, sets: s, material, shape })
}
add('tabby', 'women-bags', 'bag', 'shoulder', 'Leather', [
  ['Tabby Shoulder Bag 12', 250, ['tabby20-a', 'tabby-denim']], ['Tabby Shoulder Bag 33', 525, ['tabby26-black', 'tabby26-chalk']],
  ['Tabby Top Handle 20', 395, ['tabby20-b', 'tabby-burgundy']], ['Tabby Shoulder Bag 26 In Signature Canvas', 450, ['tabby-chain-sig']],
  ['Tabby Chain Shoulder Bag 26 In Signature Canvas', 495, ['tabby-chain-sig']], ['Soft Tabby Shoulder Bag 26', 450, ['soft-jacquard', 'tabby26-saddle']],
  ['Tabby Shoulder Bag 26 In Denim', 450, ['tabby-denim']], ['Tabby Shoulder Bag 20 In Cherry Denim', 425, ['tabby-cherry']],
  ['Tabby Shoulder Bag 26 With Snakeskin Detail', 595, ['tabby26-saddle']], ['Tabby Pillow Shoulder Bag 18', 350, ['tabby20-quilt', 'tabby26-quilt']],
  ['Tabby Shoulder Bag 20 In Burgundy', 395, ['tabby-burgundy']], ['Soft Tabby Shoulder Bag 20', 395, ['soft-jacquard']],
])
add('tabby', 'women-crossbody', 'bag', 'crossbody', 'Leather', [
  ['Tabby Chain Crossbody Bag 19 In Signature Canvas', 295, ['tabby-chain-sig']], ['Tabby Crossbody Wristlet', 195, ['chain-xbody']],
  ['Tabby Camera Bag', 325, ['chain-xbody-quilt', 'chain-xbody']],
])
add('brooklyn', 'women-bags', 'bag', 'shoulder', 'Pebble Leather', [
  ['Brooklyn Shoulder Bag 23', 250, ['hobo-black', 'hobo-burgundy']], ['Brooklyn Shoulder Bag 33', 395, ['brooklyn-28', 'hobo-burgundy-2']],
  ['Brooklyn Hobo 30', 375, ['hobo-burgundy']], ['Brooklyn Shoulder Bag 28 In Burgundy', 350, ['hobo-burgundy-2']],
  ['Brooklyn Shoulder Bag 39 In Suede', 450, ['shoulder-suede']], ['Brooklyn Shoulder Bag 23 In Black Pebble', 250, ['hobo-black']],
])
add('chelsea', 'women-bags', 'bag', 'shoulder', 'Leather', [
  ['Chelsea Shoulder Bag 23', 250, ['shoulder-black']], ['Chelsea Shoulder Bag 30 In Suede', 395, ['shoulder-suede']],
  ['Chelsea Shoulder Bag 30 In Olive', 350, ['chelsea-olive']], ['Chelsea Shoulder Bag 26 With Chain', 325, ['chelsea-chain', 'chelsea-26']],
  ['Chelsea Baguette Bag', 295, ['chelsea-26']],
])
add('jet', 'women-bags', 'bag', 'shoulder', 'Leather', [
  ['Jet Shoulder Bag 30', 375, ['jet', 'shoulder-black']], ['Jet Shoulder Bag In Suede', 395, ['shoulder-suede']], ['Jet Mini Shoulder Bag', 250, ['jet']],
])
add('rowan', 'women-bags', 'bag', 'shoulder', 'Leather', [
  ['Rowan Satchel In Signature Canvas', 395, ['satchel-sig']], ['Rowan Satchel', 375, ['satchel-chalk', 'satchel-suede']],
  ['Rowan Satchel In Suede', 425, ['satchel-suede']], ['Rowan Top Handle 22', 350, ['satchel-chalk']],
])
add('rowan', 'women-crossbody', 'bag', 'crossbody', 'Leather', [['Rowan Crossbody', 275, ['satchel-sig', 'satchel-chalk']]])
add('coach-originals', 'women-bags', 'bag', 'shoulder', 'Signature Canvas', [
  ['Kisslock Frame Bag In Signature Canvas', 395, ['frame-sig']], ['Swinger Bag 20 In Signature Canvas', 295, ['xbody-sig']],
  ['Coach Originals Shoulder Bag In Signature Canvas', 350, ['frame-sig', 'tabby-chain-sig']],
])
add('coach-originals', 'women-crossbody', 'bag', 'crossbody', 'Signature Canvas', [
  ['Coach Originals Pocket Crossbody In Signature Canvas', 275, ['xbody-sig']], ['Coach Originals Camera Bag In Signature Canvas', 295, ['xbody-sig']],
])
add('coachtopia', 'women-bags', 'bag', 'tote', 'Recycled Leather', [
  ['Coachtopia Loop Hobo In Checkerboard', 325, ['hobo-check']], ['Coachtopia Loop Shoulder Bag', 295, ['hobo-check']],
  ['Coachtopia Shearling Bucket Bag', 395, ['bucket-shearling']], ['Coachtopia Loop Tote', 350, ['bucket-shearling', 'hobo-check']],
])
add('signature', 'women-bags', 'bag', 'tote', 'Pebble Leather', [
  ['Cargo Tote 42', 450, ['tote-black', 'tote-taupe']], ['Cargo Tote 31', 395, ['tote-taupe', 'tote-black']], ['Cargo Tote In Taupe', 450, ['tote-taupe']],
  ['Lana Shoulder Bag 23 In Suede', 375, ['shoulder-suede']], ['Lana Shoulder Bag 23', 350, ['shoulder-black']],
])
add('signature', 'women-crossbody', 'bag', 'crossbody', 'Suede', [
  ['Bandit Crossbody In Suede', 325, ['xbody-suede']], ['Bandit Crossbody 22', 295, ['xbody-suede']],
])
add('charter', 'men-bags', 'bag', 'backpack', 'Pebble Leather', [
  ['Charter Backpack', 550, ['backpack']], ['Charter Backpack 24', 495, ['backpack']], ['Charter Slim Backpack', 450, ['backpack']],
  ['Charter Tote 40', 495, ['tote-black']], ['Charter North South Tote', 450, ['tote-black']],
  ['Charter Crossbody In Suede', 350, ['xbody-suede']], ['Charter Sling Bag', 325, ['xbody-suede']],
])
add('signature', 'women-wallets', 'wallet', 'wallet', 'Signature Canvas', [
  ['Long Zip Around Wallet In Signature Canvas', 175, ['wallet-sig']], ['Medium Corner Zip Wallet In Signature Canvas', 150, ['wallet-sig']],
  ['Snap Wallet In Signature Canvas', 125, ['wallet-sig']], ['Card Case In Signature Canvas', 85, ['wallet-sig']],
])
add('signature', 'women-shoes', 'shoe', 'shoe', 'Leather', [
  ['Ellie Suede Bootie', 350, ['boot-suede']], ['Nyla Fisherman Sandal', 175, ['sandal']], ['Strappy Leather Sandal', 150, ['sandal']],
  ['Clip Court Sneaker', 175, ['sneaker']],
])
add('signature', 'men-shoes', 'shoe', 'shoe', 'Leather', [['Lowline Low Top Sneaker', 195, ['sneaker']], ['High Line Sneaker', 225, ['sneaker']]])
add('signature', 'women-clothing', 'clothing', 'mini', 'Organic Cotton Denim', [
  ['Denim Shirt Dress', 395, ['dress-denim']], ['Essential Graphic T-Shirt', 125, ['tee-brown']],
  ['Denim Jacket With Corduroy Collar', 450, ['jacket-denim-w']], ['Denim Trucker Jacket', 395, ['jacket-denim-w2']],
  ['Leather Hooded Jacket', 995, ['jacket-leather']],
])
add('signature', 'men-clothing', 'clothing', 'mini', 'Cotton', [
  ['Denim Jacket', 425, ['jacket-denim-m']], ['Suede Shirt Jacket', 895, ['jacket-suede-m']], ['Quilted Liner Jacket', 350, ['jacket-quilt-m']],
])
add('signature', 'women-accessories', 'accessory', 'mini', 'Metal & Enamel', [
  ['Moon And Star Bag Charm', 85, ['charm-moon']], ['Celestial Bag Charm', 75, ['charm-moon']], ['Knit Hood', 120, ['hood-red']], ['Bow Knit Balaclava', 110, ['hood-red']],
])
add('signature', 'women-wallets', 'wallet', 'wallet', 'Signature Canvas', [['Small Trifold Wallet In Signature Canvas', 110, ['wallet-sig']], ['Corner Zip Wristlet In Signature Canvas', 95, ['wallet-sig']]])
add('signature', 'fragrance', 'fragrance', 'mini', 'Fragrance', [
  ['Coach Blue Eau De Toilette 60 ml', 55, ['fragrance-blue']], ['Coach Blue Eau De Toilette 100 ml', 75, ['fragrance-blue']],
  ['Coach Floral Eau De Parfum 50 ml', 70, ['fragrance-pink']], ['Coach Floral Eau De Parfum 90 ml', 95, ['fragrance-pink']],
  ['Coach Love Eau De Parfum 50 ml', 70, ['fragrance-red']],
])

const catPath = (slug: string): string[] => {
  const c = categories.find((x) => x.slug === slug)
  if (!c) return []
  return c.parentSlug ? [...catPath(c.parentSlug), c.name] : [c.name]
}
const slugify = (n: string): string => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const accents: Record<string, string> = { Brass: '#c9a14a', Pewter: '#9a9a9a', Silver: '#b8b8b8' }

const products: Product[] = []
const reviews: SeedReview[] = []
const authors = ['Amelia R.', 'Priya S.', 'Olivia T.', 'Jack M.', 'Sophie L.', 'Mert K.', 'Hannah B.', 'Noah W.', 'Zeynep A.', 'Grace P.']
const reviewTitles = ['Love it', 'Great quality', 'Perfect size', 'Worth the price', 'Beautiful colour', 'A bit small for me', 'Everyday favourite']
const reviewBodies = [
  'The leather feels sturdy and the stitching is neat. I use it every day.',
  'Fits my phone, keys and a small notebook. The strap is comfortable.',
  'Colour is slightly darker than in the photos but I still like it.',
  'Arrived quickly and nicely packed. Would buy again.',
  'Smaller than I expected, check the dimensions before ordering.',
  'Bought it as a gift and it was a big hit.',
]
const descByKind: Record<Kind, (n: string, m: string, c: string, col: string) => string> = {
  bag: (n, m, c, col) => `The ${n} is crafted in ${m.toLowerCase()} and finished in ${c.toLowerCase()}. Clean lines, considered proportions and signature COACH hardware make it an everyday silhouette that works from morning to night. Part of the ${col} collection.`,
  wallet: (n, m) => `The ${n} keeps cards, cash and coins organised in ${m.toLowerCase()} with signature COACH hardware.`,
  shoe: (n, m) => `The ${n} is made in ${m.toLowerCase()} with a cushioned insole for all-day comfort.`,
  clothing: (n, m) => `The ${n} is cut from ${m.toLowerCase()} with COACH detailing for an easy, modern fit.`,
  accessory: (n) => `The ${n} adds a playful finishing touch to your bag or outfit.`,
  fragrance: (n) => `${n}: a signature COACH scent with fresh top notes and a warm, woody base.`,
}

let giftCounter = 0
specs.forEach((sp, i) => {
  const brand = brands.find((b) => b.slug === sp.brand) as Brand
  const code = sp.code ?? `C${String.fromCharCode(65 + (i % 26))}${String(100 + i).padStart(3, '0')} B4/${(sets[sp.sets[0] as string]?.colorName ?? 'BK').slice(0, 2).toUpperCase()}`
  const styleNo = code.split(' ')[0] as string
  const id = sp.id ?? `${slugify(sp.name)}-${styleNo.toLowerCase()}`
  const onSale = !sp.code && rand() < 0.22
  const finalPrice = onSale ? Math.round((sp.price * (0.7 + rand() * 0.15)) / 500) * 500 : sp.price
  const metal = sp.colorLabels?.[0]?.split('/')[0] ?? 'Brass'
  const variants: ProductVariant[] = sp.sets.map((sid, k) => {
    const set = sets[sid] as ImageSet
    const label = sp.colorLabels?.[k] ?? (sp.kind === 'bag' || sp.kind === 'wallet' ? coachColor(set, metal === 'B4' ? 'Brass' : metal) : set.colorName)
    return { id: `${styleNo.toLowerCase()}-${slugify(label)}`, colorName: label, colorHex: set.colorHex, accentHex: accents[metal] ?? '#c9a14a', inStock: k === 0 || rand() > 0.15, images: set.images }
  })
  const first = variants[0] as ProductVariant
  const campaignSlugs: string[] = []
  if (onSale) campaignSlugs.push('winter-sale')
  if (finalPrice <= 15000 || sp.kind === 'fragrance') campaignSlugs.push('gift-shop')
  const isNew = sp.code ? ['CFQ99', 'CDZ34', 'CDS61'].includes(styleNo) : rand() < 0.18
  if (isNew) campaignSlugs.push('new-arrivals')
  if (rand() < 0.2) campaignSlugs.push('members-week')
  // £150 altındaki cüzdan/aksesuarların her ikincisi hediye kategorisine (kategoriler boş kalmasın)
  const giftable = finalPrice <= 15000 && (sp.kind === 'wallet' || sp.kind === 'accessory' || sp.kind === 'bag')
  const categorySlug = giftable && (giftCounter++ % 2 === 1) ? 'gifts-under-150' : sp.cat
  const shown = int(0, 6)
  let sum = 0
  for (let r = 0; r < shown; r++) {
    const rating = Math.max(1, Math.min(5, int(4, 5) - (rand() < 0.1 ? 2 : 0)))
    sum += rating
    reviews.push({ id: `rv-${i}-${r}`, productId: id, author: pick(authors), rating, title: pick(reviewTitles), body: pick(reviewBodies), createdAt: new Date(Date.UTC(2026, int(0, 10), int(1, 28))).toISOString() })
  }
  const [rv, rc] = sp.rating ?? [shown ? Math.round((sum / shown) * 10) / 10 : Math.round((4.4 + rand() * 0.5) * 10) / 10, int(shown, 420)]
  const dims: Record<Kind, string> = {
    bag: `${int(18, 42)} (L) x ${int(12, 30)} (H) x ${int(5, 15)} (W) cm`, wallet: '19 (L) x 10 (H) x 2.5 (W) cm',
    shoe: 'UK sizes 3–9', clothing: 'Sizes XS–XL', accessory: 'One size', fragrance: sp.name.match(/\d+ ml/)?.[0] ?? '50 ml',
  }
  products.push({
    id, slug: id.replace(/-[a-z0-9]+$/, ''), sku: code, name: sp.name,
    brandSlug: brand.slug, brandName: brand.name, categorySlug, categoryPath: catPath(categorySlug),
    price: finalPrice, compareAtPrice: onSale ? sp.price : null, currency: 'GBP', material: sp.material,
    description: sp.description ?? descByKind[sp.kind](sp.name, sp.material, first.colorName, brand.name),
    details: [`Material: ${sp.material}`, `Colour: ${first.colorName}`, `Collection: ${brand.name}`, `Style number: ${styleNo}`],
    dimensions: dims[sp.kind],
    variants, images: first.images, art: { shape: sp.shape, color: first.colorHex, accent: first.accentHex },
    rating: rv, reviewCount: rc, isNew, isBestSeller: sp.bestSeller ?? false,
    campaignSlugs, tags: [sp.kind, sp.material.toLowerCase()],
    // Temel 16 ürün “New & noteworthy” sırasında en üstte kalsın diye en yeni tarihi alır
    createdAt: new Date(Date.UTC(2026, sp.code ? 11 : int(0, 10), sp.code ? 20 - (i % 16) : int(1, 28))).toISOString(),
  })
})

// Puanı olup örnek yorumu olmayan ürünlere iki yorum ekle ("1138 reviews" yazıp liste boş kalmasın)
products.filter((p) => p.reviewCount > 0 && !reviews.some((r) => r.productId === p.id)).forEach((p, i) => {
  for (const k of [0, 1]) {
    reviews.push({
      id: `rx-${i}-${k}`, productId: p.id, author: authors[(i + k * 3) % authors.length] as string, rating: 5 - k,
      title: reviewTitles[(i + k) % 5] as string, body: reviewBodies[(i + k * 2) % 4] as string,
      createdAt: new Date(Date.UTC(2026, 9 + k, 3 + i)).toISOString(),
    })
  }
})

const banners: Banner[] = [
  { id: 'b1', eyebrow: 'New season · Autumn 2026', title: 'Quiet luxury, made for every day.', text: 'Discover the new COACH silhouettes: considered leather goods, signature hardware and shapes designed to move with you.', ctaLabel: 'Shop the collection', ctaTo: '/shop/women-bags', background: '#f5f2ec', foreground: '#0a0a0a', image: '/images/products/tabby26-black-0.jpg', caption: 'Tabby Shoulder Bag 26' },
  { id: 'b2', eyebrow: 'The Gift Shop', title: 'Gifts they will keep.', text: 'Find styles for everything the holidays bring — wrapped with care.', ctaLabel: 'Shop gifts', ctaTo: '/campaign/gift-shop', background: '#f5f2ec', foreground: '#0a0a0a', image: '/images/banners/model-1.jpg', caption: 'Tabby Shoulder Bag 26 in Chalk' },
  { id: 'b3', eyebrow: 'The Tabby collection', title: 'An icon, reimagined.', text: 'Soft leather, signature hardware and a shape that has become a COACH signature.', ctaLabel: 'Explore Tabby', ctaTo: '/brand/tabby', background: '#0a0a0a', foreground: '#ffffff', image: '/images/banners/model-2.jpg', caption: 'The Tabby collection' },
]

const stores: ShopLocation[] = [
  { id: 's1', name: 'Regent Street', city: 'London', address: '1 Example Street, London W1 0AA', phone: '020 0000 0001', hours: 'Mon–Sat 10:00–20:00, Sun 12:00–18:00' },
  { id: 's2', name: 'Covent Garden', city: 'London', address: '2 Sample Row, London WC2 0BB', phone: '020 0000 0002', hours: 'Mon–Sat 10:00–20:00, Sun 12:00–18:00' },
  { id: 's3', name: 'Trafford', city: 'Manchester', address: '3 Demo Way, Manchester M17 0CC', phone: '0161 000 0003', hours: 'Mon–Sun 10:00–21:00' },
  { id: 's4', name: 'Bicester Village', city: 'Bicester', address: '4 Placeholder Lane, Bicester OX26 0DD', phone: '01869 000 004', hours: 'Mon–Sun 09:00–20:00' },
  { id: 's5', name: 'Princes Street', city: 'Edinburgh', address: '5 Mock Avenue, Edinburgh EH2 0EE', phone: '0131 000 0005', hours: 'Mon–Sat 09:30–19:00, Sun 11:00–18:00' },
]

const faq: FaqItem[] = [
  { id: 'f1', group: 'Orders', question: 'How can I track my order?', answer: 'Sign in and open My Orders. Each order shows its current status.' },
  { id: 'f2', group: 'Orders', question: 'Can I change my order after placing it?', answer: 'Orders are processed quickly. Contact us within one hour and we will try to help.' },
  { id: 'f3', group: 'Delivery', question: 'How much is delivery?', answer: 'Standard delivery is £4.95 and complimentary on orders over £250. Express delivery is £12.' },
  { id: 'f4', group: 'Delivery', question: 'Do you ship outside the UK?', answer: 'This demo store only simulates UK delivery.' },
  { id: 'f5', group: 'Returns', question: 'What is your returns policy?', answer: 'Unworn items can be returned within 30 days for a full refund.' },
  { id: 'f6', group: 'Returns', question: 'Are sale items returnable?', answer: 'Yes, sale items follow the same 30-day policy.' },
  { id: 'f7', group: 'Payment', question: 'Which payment methods do you accept?', answer: 'Card, PayPal and Klarna are shown. All payments in this demo are simulated.' },
  { id: 'f8', group: 'Account', question: 'I forgot my password.', answer: 'Use “Forgot password” on the sign-in page to receive a reset link.' },
]

const shipping: ShippingMethod[] = [
  { id: 'standard', name: 'Standard Delivery', description: '3–5 working days', price: 495, freeOver: 25000 },
  { id: 'express', name: 'Express Delivery', description: '1–2 working days', price: 1200, freeOver: null },
  { id: 'click-collect', name: 'Click & Collect', description: 'Collect in store in 2–4 days', price: 0, freeOver: null },
]

const write = (name: string, data: unknown): void => writeFileSync(join(out, name), JSON.stringify(data, null, 2) + '\n')
write('products.json', products)
write('categories.json', categories)
write('brands.json', brands)
write('campaigns.json', campaigns)
write('banners.json', banners)
write('reviews.json', reviews)
write('stores.json', stores)
write('faq.json', faq)
write('shipping-methods.json', shipping)
console.log(`Wrote ${products.length} products, ${categories.length} categories, ${brands.length} brands, ${reviews.length} reviews to ${out}`)
