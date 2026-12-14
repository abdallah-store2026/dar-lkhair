'use client'

import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Lock, Loader2, Store, Package } from 'lucide-react'
import { fetchProducts, fetchSettings, saveSettings, createProduct, updateProduct, deleteProduct } from '@/lib/supabase'
import type { Product, StoreSettings, Badge, Season, Lang } from '@/lib/types'
import { T, t as tr } from '@/lib/i18n'

type Tab = 'products' | 'settings'

const emptyProduct: Omit<Product, 'id'> = {
  name_ar: '',
  name_fr: '',
  size_ml: 100,
  price: 0,
  old_price: null,
  badge: null,
  season: 'all',
  notes_top: '',
  notes_heart: '',
  notes_base: '',
  longevity: '',
  image_url: '',
  in_stock: true,
  sort_order: 0,
}

const BADGES: { value: Badge; ar: string; fr: string }[] = [
  { value: null, ar: 'بدون', fr: 'Aucun' },
  { value: 'best_seller', ar: 'الأكثر طلباً 🔥', fr: 'Best-seller 🔥' },
  { value: 'new', ar: 'جديد ✨', fr: 'Nouveau ✨' },
  { value: 'pack', ar: 'عرض الباك 🎁', fr: 'Offre Pack 🎁' },
]

const SEASONS: { value: Season; ar: string; fr: string }[] = [
  { value: 'winter', ar: 'عطر شتوي ❄️', fr: 'Hiver ❄️' },
  { value: 'summer', ar: 'عطر صيفي ☀️', fr: 'Été ☀️' },
  { value: 'all', ar: 'لجميع الفصول 🌸🍂', fr: 'Toutes saisons 🌸🍂' },
]

const inputCls =
  'w-full px-3 py-2.5 rounded-xl bg-white border border-[var(--sand)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]'

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false)
  const [lang, setLang] = useState<Lang>('ar')

  useEffect(() => {
    if (window.sessionStorage.getItem('dar-alatr-admin') === '1') setUnlocked(true)
  }, [])

  if (!unlocked) return <PinGate lang={lang} setLang={setLang} onOk={() => setUnlocked(true)} />
  return <AdminPanel lang={lang} />
}

function PinGate({ lang, setLang, onOk }: { lang: Lang; setLang: (l: Lang) => void; onOk: () => void }) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState(false)

  const submit = () => {
    if (pin === '4321') {
      window.sessionStorage.setItem('dar-alatr-admin', '1')
      onOk()
    } else {
      setError(true)
      setPin('')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--cream)] p-4">
      <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-sm text-center border border-[var(--sand)]">
        <div className="w-14 h-14 mx-auto rounded-full bg-[var(--brand)]/10 flex items-center justify-center mb-4">
          <Lock className="w-6 h-6 text-[var(--brand)]" />
        </div>
        <h1 className="font-lux font-bold text-xl mb-1">{T.admin[lang]}</h1>
        <p className="text-xs text-[var(--muted)] mb-5">{T.adminPin[lang]}</p>
        <input
          type="password"
          inputMode="numeric"
          value={pin}
          onChange={(e) => {
            setPin(e.target.value)
            setError(false)
          }}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          className="w-full text-center tracking-[0.5em] text-2xl py-3 rounded-xl bg-[var(--cream)] border border-[var(--sand)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          dir="ltr"
        />
        {error && <p className="text-[var(--danger)] text-sm mt-2 font-semibold">{T.adminWrong[lang]}</p>}
        <button
          onClick={submit}
          className="w-full mt-4 py-3 rounded-xl bg-[var(--brand)] text-white font-bold hover:opacity-90 transition"
        >
          {T.adminEnter[lang]}
        </button>
        <button
          onClick={() => setLang(lang === 'ar' ? 'fr' : 'ar')}
          className="mt-4 text-xs text-[var(--muted)] hover:text-[var(--brand)]"
        >
          {lang === 'ar' ? 'FR' : 'AR'}
        </button>
      </div>
    </div>
  )
}

function AdminPanel({ lang }: { lang: Lang }) {
  const [tab, setTab] = useState<Tab>('products')
  const [products, setProducts] = useState<Product[]>([])
  const [settings, setSettings] = useState<StoreSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Product | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    ;(async () => {
      try {
        const [p, s] = await Promise.all([fetchProducts(), fetchSettings()])
        setProducts(p)
        setSettings(s)
      } catch {
        // surfaces via empty states
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const flashSaved = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm(T.adminDeleteConfirm[lang])) return
    await deleteProduct(id)
    setProducts((ps) => ps.filter((p) => p.id !== id))
  }

  const handleSaveProduct = async (data: Omit<Product, 'id'>, id?: string) => {
    if (id) {
      await updateProduct(id, data)
      setProducts((ps) => ps.map((p) => (p.id === id ? { ...p, ...data } : p)))
    } else {
      await createProduct(data)
      const refreshed = await fetchProducts()
      setProducts(refreshed)
    }
    setEditing(null)
    setIsNew(false)
    flashSaved()
  }

  const handleSaveSettings = async (s: StoreSettings) => {
    await saveSettings(s)
    setSettings(s)
    flashSaved()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--cream)]">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--brand)]" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--cream)]">
      <header className="bg-[var(--espresso)] text-[var(--cream)] sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="font-lux font-bold">{T.admin[lang]}</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setLang(lang === 'ar' ? 'fr' : 'ar')}
              className="h-8 px-3 rounded-full border border-[var(--cream)]/40 text-xs font-bold hover:bg-[var(--cream)]/10 transition"
            >
              {lang === 'ar' ? 'FR' : 'AR'}
            </button>
            <a href="/" className="h-8 px-3 rounded-full bg-[var(--cream)]/10 text-xs flex items-center hover:bg-[var(--cream)]/20 transition">
              {lang === 'ar' ? 'المتجر' : 'Boutique'}
            </a>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-4 flex gap-1 -mb-px">
          {(
            [
              { id: 'products' as Tab, label: T.adminProducts[lang], icon: Package },
              { id: 'settings' as Tab, label: T.adminSettings[lang], icon: Store },
            ]
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold transition border-b-2 ${
                tab === id ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </header>

      {saved && (
        <div className="fixed top-16 start-1/2 -translate-x-1/2 z-50 bg-[var(--success)] text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg animate-fade-up">
          {T.adminSaved[lang]}
        </div>
      )}

      <main className="max-w-5xl mx-auto px-4 py-6">
        {tab === 'products' ? (
          <>
            <button
              onClick={() => {
                setEditing({ ...emptyProduct, id: '' })
                setIsNew(true)
              }}
              className="mb-5 flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--brand)] text-white font-bold text-sm hover:opacity-90 transition"
            >
              <Plus className="w-4 h-4" />
              {T.adminAdd[lang]}
            </button>

            <div className="space-y-3">
              {products.map((p) => (
                <div key={p.id} className="bg-white rounded-2xl border border-[var(--sand)] p-4 flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image_url} alt="" className="w-14 h-14 rounded-xl object-cover bg-[var(--sand)]" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm truncate">{lang === 'ar' ? p.name_ar : p.name_fr}</p>
                    <p className="text-xs text-[var(--muted)]">
                      {p.size_ml}ml — {p.price} {lang === 'ar' ? 'درهم' : 'MAD'} —{' '}
                      {p.in_stock ? T.adminInStock[lang] : T.adminOutOfStock[lang]}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setEditing(p)
                      setIsNew(false)
                    }}
                    className="p-2 rounded-full hover:bg-[var(--sand)] transition"
                    aria-label={T.adminEdit[lang]}
                  >
                    <Pencil className="w-4 h-4 text-[var(--brand)]" />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="p-2 rounded-full hover:bg-red-50 transition"
                    aria-label={T.adminDelete[lang]}
                  >
                    <Trash2 className="w-4 h-4 text-[var(--danger)]" />
                  </button>
                </div>
              ))}
              {products.length === 0 && (
                <p className="text-center text-[var(--muted)] py-10">{T.noResults[lang]}</p>
              )}
            </div>
          </>
        ) : (
          settings && <SettingsForm settings={settings} lang={lang} onSave={handleSaveSettings} />
        )}
      </main>

      {editing && (
        <ProductForm
          lang={lang}
          initial={editing}
          isNew={isNew}
          onCancel={() => {
            setEditing(null)
            setIsNew(false)
          }}
          onSave={handleSaveProduct}
        />
      )}
    </div>
  )
}

function ProductForm({
  lang,
  initial,
  isNew,
  onCancel,
  onSave,
}: {
  lang: Lang
  initial: Product
  isNew: boolean
  onCancel: () => void
  onSave: (data: Omit<Product, 'id'>, id?: string) => void
}) {
  const [form, setForm] = useState<Omit<Product, 'id'>>({
    name_ar: initial.name_ar,
    name_fr: initial.name_fr,
    size_ml: initial.size_ml,
    price: initial.price,
    old_price: initial.old_price,
    badge: initial.badge,
    season: initial.season,
    notes_top: initial.notes_top,
    notes_heart: initial.notes_heart,
    notes_base: initial.notes_base,
    longevity: initial.longevity,
    image_url: initial.image_url,
    in_stock: initial.in_stock,
    sort_order: initial.sort_order,
  })

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }))

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={onCancel}>
      <div
        className="bg-[var(--cream)] w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto thin-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-[var(--sand)] flex items-center justify-between sticky top-0 bg-[var(--cream)] z-10">
          <h3 className="font-bold">{isNew ? T.adminAdd[lang] : T.adminEdit[lang]}</h3>
          <button onClick={onCancel} className="text-sm text-[var(--muted)] hover:text-[var(--espresso)]">
            {T.adminCancel[lang]}
          </button>
        </div>
        <div className="p-5 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold">{T.adminNameAr[lang]}</span>
              <input value={form.name_ar} onChange={(e) => set('name_ar', e.target.value)} className={inputCls} dir="rtl" />
            </label>
            <label className="block">
              <span className="text-xs font-semibold">{T.adminNameFr[lang]}</span>
              <input value={form.name_fr} onChange={(e) => set('name_fr', e.target.value)} className={inputCls} dir="ltr" />
            </label>
            <label className="block">
              <span className="text-xs font-semibold">{T.adminSize[lang]}</span>
              <input type="number" value={form.size_ml} onChange={(e) => set('size_ml', Number(e.target.value))} className={inputCls} dir="ltr" />
            </label>
            <label className="block">
              <span className="text-xs font-semibold">{T.adminPrice[lang]}</span>
              <input type="number" value={form.price} onChange={(e) => set('price', Number(e.target.value))} className={inputCls} dir="ltr" />
            </label>
            <label className="block">
              <span className="text-xs font-semibold">{T.adminOldPrice[lang]}</span>
              <input
                type="number"
                value={form.old_price ?? ''}
                onChange={(e) => set('old_price', e.target.value ? Number(e.target.value) : null)}
                className={inputCls}
                dir="ltr"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold">{T.adminBadge[lang]}</span>
              <select value={form.badge ?? ''} onChange={(e) => set('badge', (e.target.value || null) as Badge)} className={inputCls}>
                {BADGES.map((b) => (
                  <option key={b.ar} value={b.value ?? ''}>
                    {b[lang]}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-semibold">{T.adminSeason[lang]}</span>
              <select value={form.season} onChange={(e) => set('season', e.target.value as Season)} className={inputCls}>
                {SEASONS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s[lang]}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-semibold">{T.adminStock[lang]}</span>
              <select
                value={form.in_stock ? '1' : '0'}
                onChange={(e) => set('in_stock', e.target.value === '1')}
                className={inputCls}
              >
                <option value="1">{T.adminInStock[lang]}</option>
                <option value="0">{T.adminOutOfStock[lang]}</option>
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold">{T.adminImage[lang]}</span>
              <input value={form.image_url} onChange={(e) => set('image_url', e.target.value)} className={inputCls} dir="ltr" />
            </label>
            <label className="block">
              <span className="text-xs font-semibold">{T.adminNotesTop[lang]}</span>
              <input value={form.notes_top} onChange={(e) => set('notes_top', e.target.value)} className={inputCls} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold">{T.adminNotesHeart[lang]}</span>
              <input value={form.notes_heart} onChange={(e) => set('notes_heart', e.target.value)} className={inputCls} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold">{T.adminNotesBase[lang]}</span>
              <input value={form.notes_base} onChange={(e) => set('notes_base', e.target.value)} className={inputCls} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold">{T.adminLongevity[lang]}</span>
              <input value={form.longevity} onChange={(e) => set('longevity', e.target.value)} className={inputCls} />
            </label>
          </div>
          <button
            onClick={() => onSave(form, initial.id || undefined)}
            disabled={!form.name_ar || !form.name_fr || form.price <= 0}
            className="w-full py-3 rounded-xl bg-[var(--brand)] text-white font-bold hover:opacity-90 transition disabled:opacity-40"
          >
            {T.adminSave[lang]}
          </button>
        </div>
      </div>
    </div>
  )
}

function SettingsForm({
  settings,
  lang,
  onSave,
}: {
  settings: StoreSettings
  lang: Lang
  onSave: (s: StoreSettings) => void
}) {
  const [form, setForm] = useState<StoreSettings>(settings)
  const set = <K extends keyof StoreSettings>(k: K, v: StoreSettings[K]) => setForm((f) => ({ ...f, [k]: v }))

  return (
    <div className="bg-white rounded-3xl border border-[var(--sand)] p-6 max-w-2xl mx-auto space-y-4">
      <label className="block">
        <span className="text-xs font-semibold">{T.adminStoreTitle[lang]}</span>
        <input value={form.store_title} onChange={(e) => set('store_title', e.target.value)} className={inputCls} />
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block">
          <span className="text-xs font-semibold">{T.adminPrimaryColor[lang]}</span>
          <div className="flex gap-2 items-center">
            <input type="color" value={form.primary_color} onChange={(e) => set('primary_color', e.target.value)} className="w-12 h-10 rounded-lg cursor-pointer" />
            <input value={form.primary_color} onChange={(e) => set('primary_color', e.target.value)} className={inputCls} dir="ltr" />
          </div>
        </label>
        <label className="block">
          <span className="text-xs font-semibold">{T.adminAccentColor[lang]}</span>
          <div className="flex gap-2 items-center">
            <input type="color" value={form.accent_color} onChange={(e) => set('accent_color', e.target.value)} className="w-12 h-10 rounded-lg cursor-pointer" />
            <input value={form.accent_color} onChange={(e) => set('accent_color', e.target.value)} className={inputCls} dir="ltr" />
          </div>
        </label>
        <label className="block">
          <span className="text-xs font-semibold">{T.adminHeroTitle[lang]}</span>
          <input value={form.hero_title} onChange={(e) => set('hero_title', e.target.value)} className={inputCls} />
        </label>
        <label className="block">
          <span className="text-xs font-semibold">{T.adminHeroImage[lang]}</span>
          <input value={form.hero_image} onChange={(e) => set('hero_image', e.target.value)} className={inputCls} dir="ltr" />
        </label>
        <label className="block">
          <span className="text-xs font-semibold">{T.adminWhatsapp[lang]}</span>
          <input value={form.whatsapp_number} onChange={(e) => set('whatsapp_number', e.target.value)} className={inputCls} dir="ltr" placeholder="2126XXXXXXXX" />
        </label>
        <label className="block">
          <span className="text-xs font-semibold">{T.adminShipping[lang]}</span>
          <input type="number" value={form.shipping_fee} onChange={(e) => set('shipping_fee', Number(e.target.value))} className={inputCls} dir="ltr" />
        </label>
        <label className="block">
          <span className="text-xs font-semibold">{T.adminInstagram[lang]}</span>
          <input value={form.instagram_url} onChange={(e) => set('instagram_url', e.target.value)} className={inputCls} dir="ltr" placeholder="https://instagram.com/..." />
        </label>
        <label className="block">
          <span className="text-xs font-semibold">{T.adminTiktok[lang]}</span>
          <input value={form.tiktok_url} onChange={(e) => set('tiktok_url', e.target.value)} className={inputCls} dir="ltr" placeholder="https://tiktok.com/@..." />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-xs font-semibold">{T.adminPixel[lang]}</span>
          <input value={form.facebook_pixel_id} onChange={(e) => set('facebook_pixel_id', e.target.value)} className={inputCls} dir="ltr" placeholder="1234567890" />
        </label>
      </div>
      <button
        onClick={() => onSave(form)}
        className="w-full py-3 rounded-xl bg-[var(--brand)] text-white font-bold hover:opacity-90 transition"
      >
        {T.adminSave[lang]}
      </button>
    </div>
  )
}
