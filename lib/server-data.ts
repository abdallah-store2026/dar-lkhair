import { createClient } from '@supabase/supabase-js'
import type { Product, StoreSettings } from './types'

function getClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  return createClient(url, key)
}

export async function getSettings(): Promise<StoreSettings | null> {
  const supabase = getClient()
  if (!supabase) return null
  try {
    const { data, error } = await supabase
      .from('store_settings')
      .select('*')
      .eq('id', 1)
      .maybeSingle()
    if (error) return null
    return data
  } catch {
    return null
  }
}

export async function fetchProductsServer(): Promise<Product[]> {
  const supabase = getClient()
  if (!supabase) return []
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('sort_order', { ascending: true })
    if (error) return []
    return data ?? []
  } catch {
    return []
  }
}
