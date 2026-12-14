import { fetchProductsServer, getSettings } from '@/lib/server-data'
import Storefront from '@/components/storefront'
import { StoreProvider } from '@/components/store-context'
import type { StoreSettings } from '@/lib/types'

export const dynamic = 'force-dynamic'

const fallbackSettings: StoreSettings = {
  store_title: 'متجر دار العطر',
  primary_color: '#8B5E3C',
  accent_color: '#C6A15B',
  hero_title: 'دار العطر',
  hero_image: 'https://images.pexels.com/photos/37127787/pexels-photo-37127787.jpeg?auto=compress&cs=tinysrgb&w=1600',
  whatsapp_number: '212600000000',
  instagram_url: '',
  tiktok_url: '',
  shipping_fee: 30,
  facebook_pixel_id: '',
}

export default async function Page() {
  const [settings, products] = await Promise.all([
    getSettings(),
    fetchProductsServer(),
  ])

  return (
    <StoreProvider settings={settings ?? fallbackSettings} products={products}>
      <Storefront />
    </StoreProvider>
  )
}
