'use client'

import { createClient } from '@supabase/supabase-js'
import type { Product, StoreSettings } from './types'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

function assertEnv(v: string | undefined, name: string): string {
  if (!v) throw new Error(`${name} is not configured`)
  return v
}

let client: ReturnType<typeof createClient> | null = null

function getSupabase() {
  if (!client) {
    client = createClient(assertEnv(url, 'NEXT_PUBLIC_SUPABASE_URL'), assertEnv(anonKey, 'NEXT_PUBLIC_SUPABASE_ANON_KEY'))
  }
  return client
}

export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await getSupabase()
    .from('products')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function fetchSettings(): Promise<StoreSettings | null> {
  const { data, error } = await getSupabase()
    .from('store_settings')
    .select('*')
    .eq('id', 1)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function saveSettings(settings: StoreSettings): Promise<void> {
  const { error } = await getSupabase()
    .from('store_settings')
    .update({ ...settings, updated_at: new Date().toISOString() })
    .eq('id', 1)
  if (error) throw error
}

export async function createProduct(product: Omit<Product, 'id'>): Promise<void> {
  const { error } = await getSupabase().from('products').insert(product)
  if (error) throw error
}

export async function updateProduct(id: string, product: Partial<Product>): Promise<void> {
  const { error } = await getSupabase().from('products').update(product).eq('id', id)
  if (error) throw error
}

export async function deleteProduct(id: string): Promise<void> {
  const { error } = await getSupabase().from('products').delete().eq('id', id)
  if (error) throw error
}

export { getSupabase as supabase }
