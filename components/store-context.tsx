'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { Lang, Product, StoreSettings } from '@/lib/types'

interface StoreCtx {
  lang: Lang
  setLang: (l: Lang) => void
  dir: 'rtl' | 'ltr'
  settings: StoreSettings
  products: Product[]
}

const defaultSettings: StoreSettings = {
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

const Ctx = createContext<StoreCtx | null>(null)

export function useStore() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

export function StoreProvider({
  children,
  settings,
  products,
}: {
  children: React.ReactNode
  settings: StoreSettings
  products: Product[]
}) {
  const [lang, setLangState] = useState<Lang>('ar')

  useEffect(() => {
    const saved = window.localStorage.getItem('dar-alatr-lang')
    if (saved === 'ar' || saved === 'fr') setLangState(saved)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = lang === 'ar' ? settings.store_title : settings.store_title + ' — Parfums'
  }, [lang, settings.store_title])

  const setLang = (l: Lang) => {
    setLangState(l)
    window.localStorage.setItem('dar-alatr-lang', l)
  }

  return (
    <Ctx.Provider value={{ lang, setLang, dir: lang === 'ar' ? 'rtl' : 'ltr', settings, products }}>
      {children}
    </Ctx.Provider>
  )
}
