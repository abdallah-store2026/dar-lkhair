export type Badge = 'best_seller' | 'new' | 'pack' | null
export type Season = 'winter' | 'summer' | 'all'
export type Lang = 'ar' | 'fr'

export interface Product {
  id: string
  name_ar: string
  name_fr: string
  size_ml: number
  price: number
  old_price: number | null
  badge: Badge
  season: Season
  notes_top: string
  notes_heart: string
  notes_base: string
  longevity: string
  image_url: string
  in_stock: boolean
  sort_order: number
}

export interface StoreSettings {
  store_title: string
  primary_color: string
  accent_color: string
  hero_title: string
  hero_image: string
  whatsapp_number: string
  instagram_url: string
  tiktok_url: string
  shipping_fee: number
  facebook_pixel_id: string
}
