'use client'

import { useEffect, useMemo, useState } from 'react'
import { MessageCircle, ArrowUp, Music2 } from 'lucide-react'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}
import { useStore } from '@/components/store-context'
import { Header } from '@/components/header'
import { ProductCard } from '@/components/product-card'
import { DetailsModal } from '@/components/details-modal'
import { OrderModal } from '@/components/order-modal'
import { ANNOUNCEMENT, T } from '@/lib/i18n'
import type { Product } from '@/lib/types'

const REVIEWS = [
  {
    name_ar: 'سعاد م. — الدار البيضاء',
    name_fr: 'Souad M. — Casablanca',
    text_ar: 'عطر رائع وثبات ممتاز! وصلني الطلب في يومين والدفع كان عند الاستلام. أكيد غادي نعاود نطلب.',
    text_fr: 'Parfum magnifique et tenue excellente ! Commande reçue en deux jours, paiement à la livraison. Je recommande vivement.',
  },
  {
    name_ar: 'ياسين ب. — مراكش',
    name_fr: 'Yassine B. — Marrakech',
    text_ar: 'خدمة نظيفة والاتصال بالواتساب سهل جداً. العطر أصلي والرائحة كتبقى معاك طول النهار.',
    text_fr: 'Service impeccable et commande par WhatsApp très simple. Le parfum est authentique et tient toute la journée.',
  },
  {
    name_ar: 'خديجة ع. — الرباط',
    name_fr: 'Khadija A. — Rabat',
    text_ar: 'جربت باك العطور الثلاثة وكل عطر أحلى من الآخر. التوصيل كان مجاني وتعامل راقي جداً.',
    text_fr: 'J\'ai pris le pack de 3 parfums, chacun plus beau que l\'autre. Livraison gratuite et contact très agréable.',
  },
]

const TRUST = [
  { icon: '💵', title: 'trustCOD' as const, desc: 'trustCODDesc' as const },
  { icon: '🚚', title: 'trustDelivery' as const, desc: 'trustDeliveryDesc' as const },
  { icon: '✨', title: 'trustQuality' as const, desc: 'trustQualityDesc' as const },
]

export default function Storefront() {
  const { lang, settings, products } = useStore()
  const [search, setSearch] = useState('')
  const [details, setDetails] = useState<Product | null>(null)
  const [order, setOrder] = useState<Product | null>(null)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return products
    return products.filter((p) => {
      const hay = `${p.name_ar} ${p.name_fr} ${p.size_ml}ml ${p.notes_top} ${p.notes_heart} ${p.notes_base}`.toLowerCase()
      return q.split(/\s+/).every((w) => hay.includes(w))
    })
  }, [search, products])

  const openOrder = (p: Product) => {
    setDetails(null)
    setOrder(p)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement bar */}
      <div className="bg-[var(--espresso)] text-[var(--cream)] text-xs sm:text-sm py-2 px-4 text-center font-semibold">
        {ANNOUNCEMENT[lang]}
      </div>

      <Header search={search} setSearch={setSearch} cartCount={0} onCartClick={() => {}} />

      {/* Hero */}
      <section className="relative h-[42vh] min-h-72 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={settings.hero_image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
        <div className="relative h-full max-w-7xl mx-auto px-4 flex flex-col justify-center items-center text-center text-white">
          <h1 className="font-lux text-4xl sm:text-6xl font-bold drop-shadow-lg">{settings.hero_title}</h1>
          <p className="mt-3 text-sm sm:text-lg max-w-xl drop-shadow">
            {lang === 'ar'
              ? 'عطور فاخرة أصالية بأسعار مناسبة — الدفع عند الاستلام لجميع المدن المغربية'
              : 'Parfums de luxe authentiques — Paiement à la livraison partout au Maroc'}
          </p>
        </div>
      </section>

      {/* Products */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-10">
        <h2 className="font-lux text-3xl font-bold text-center mb-8">{T.products[lang]}</h2>

        {filtered.length === 0 ? (
          <p className="text-center text-[var(--muted)] py-16">{T.noResults[lang]}</p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onDetails={() => setDetails(p)} onOrder={() => setOrder(p)} />
            ))}
          </div>
        )}
      </main>

      {/* Trust badges */}
      <section className="bg-[var(--sand)]/70 py-10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {TRUST.map((item) => (
            <div
              key={item.icon}
              className="bg-white rounded-2xl p-5 text-center shadow-sm border border-[var(--sand)] hover:shadow-md transition"
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <p className="font-bold text-sm">{T[item.title][lang]}</p>
              <p className="text-xs text-[var(--muted)] mt-1">{T[item.desc][lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 bg-[var(--cream)]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-lux text-3xl font-bold text-center mb-8">{T.reviewsTitle[lang]}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REVIEWS.map((r) => (
              <div key={r.name_fr} className="bg-white rounded-2xl p-5 border border-[var(--sand)] shadow-sm">
                <div className="text-[var(--accent)] text-lg tracking-widest">★★★★★</div>
                <p className="text-sm mt-2 leading-relaxed">{lang === 'ar' ? r.text_ar : r.text_fr}</p>
                <p className="mt-3 text-xs font-bold text-[var(--brand)]">{lang === 'ar' ? r.name_ar : r.name_fr}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--espresso)] text-[var(--cream)] py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-4">
            {settings.instagram_url && (
              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-[var(--cream)]/30 hover:bg-[var(--cream)]/10 transition"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
            )}
            {settings.tiktok_url && (
              <a
                href={settings.tiktok_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-[var(--cream)]/30 hover:bg-[var(--cream)]/10 transition"
                aria-label="TikTok"
              >
                <Music2 className="w-5 h-5" />
              </a>
            )}
          </div>
          <a href="/admin" className="text-xs opacity-60 hover:opacity-100 transition">
            {T.admin[lang]}
          </a>
          <p className="text-xs opacity-50">© {new Date().getFullYear()} {settings.store_title}</p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${settings.whatsapp_number.replace(/[^0-9]/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={T.whatsappInquiry[lang]}
        className="fixed bottom-5 start-5 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition"
      >
        <MessageCircle className="w-7 h-7" />
      </a>

      {/* Floating back-to-top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={T.backToTop[lang]}
          className="fixed bottom-5 end-5 z-50 w-12 h-12 rounded-full bg-[var(--espresso)] text-[var(--cream)] flex items-center justify-center shadow-lg hover:scale-110 transition"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Modals */}
      {details && (
        <DetailsModal product={details} onClose={() => setDetails(null)} onOrder={() => openOrder(details)} />
      )}
      {order && <OrderModal product={order} onClose={() => setOrder(null)} />}
    </div>
  )
}
