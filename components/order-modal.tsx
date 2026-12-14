'use client'

import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useStore } from './store-context'
import type { Product } from '@/lib/types'
import { t, formatPrice, T } from '@/lib/i18n'

export function OrderModal({
  product,
  onClose,
}: {
  product: Product
  onClose: () => void
}) {
  const { lang, settings } = useStore()
  const [qty, setQty] = useState(1)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const subtotal = product.price * qty
  const freeShipping = qty >= 2 || settings.shipping_fee === 0
  const shipping = freeShipping ? 0 : settings.shipping_fee
  const total = subtotal + shipping

  const freeLabel = t('free', lang)

  function submit() {
    if (!name.trim() || !phone.trim() || !city.trim()) {
      setError(t('errRequired', lang))
      return
    }
    if (!/^[0-9+\s-]{8,}$/.test(phone.trim())) {
      setError(t('errPhone', lang))
      return
    }
    setError('')

    const lines = [
      lang === 'ar' ? '🛍️ طلب جديد من دار العطر' : '🛍️ Nouvelle commande — Dar Al-Atr',
      '',
      `${lang === 'ar' ? 'الاسم' : 'Nom'}: ${name}`,
      `${lang === 'ar' ? 'الهاتف' : 'Téléphone'}: ${phone}`,
      `${lang === 'ar' ? 'المدينة' : 'Ville'}: ${city}`,
      address ? `${lang === 'ar' ? 'العنوان' : 'Adresse'}: ${address}` : '',
      '',
      `${lang === 'ar' ? 'العطر' : 'Parfum'}: ${lang === 'ar' ? product.name_ar : product.name_fr}`,
      `${lang === 'ar' ? 'الحجم' : 'Contenance'}: ${product.size_ml}ml`,
      `${lang === 'ar' ? 'الكمية' : 'Quantité'}: ${qty}`,
      `${lang === 'ar' ? 'سعر المنتج' : 'Sous-total'}: ${formatPrice(subtotal, lang)}`,
      `${T.shipping[lang]}: ${shipping === 0 ? freeLabel : formatPrice(shipping, lang)}`,
      `${T.total[lang]}: ${formatPrice(total, lang)}`,
    ].filter(Boolean)

    const waUrl = `https://wa.me/${settings.whatsapp_number.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(waUrl, '_blank')
    setSent(true)
  }

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/60 animate-backdrop-in flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-[var(--cream)] w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto thin-scroll animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {sent ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-[var(--success)]/10 flex items-center justify-center text-3xl mb-4">
              🎉
            </div>
            <p className="text-lg font-bold leading-relaxed">{T.thankYou[lang]}</p>
            <button
              onClick={onClose}
              className="mt-6 px-8 py-3 rounded-full bg-[var(--brand)] text-white font-bold hover:opacity-90 transition"
            >
              {t('close', lang)}
            </button>
          </div>
        ) : (
          <>
            <div className="relative p-5 border-b border-[var(--sand)] flex items-center justify-between">
              <h3 className="font-lux font-bold text-lg">{t('orderNow', lang)}</h3>
              <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[var(--sand)] transition" aria-label="close">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Product summary */}
              <div className="flex gap-3 items-center bg-white rounded-2xl p-3 border border-[var(--sand)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image_url}
                  alt={lang === 'ar' ? product.name_ar : product.name_fr}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <p className="font-bold text-sm">{lang === 'ar' ? product.name_ar : product.name_fr}</p>
                  <p className="text-xs text-[var(--muted)]">
                    {product.size_ml}ml — {formatPrice(product.price, lang)}
                  </p>
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">{t('quantity', lang)}</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded-full border border-[var(--brand)] text-[var(--brand)] flex items-center justify-center hover:bg-[var(--brand)] hover:text-white transition"
                    aria-label="minus"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-bold">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-9 rounded-full border border-[var(--brand)] text-[var(--brand)] flex items-center justify-center hover:bg-[var(--brand)] hover:text-white transition"
                    aria-label="plus"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Inputs */}
              <div className="space-y-3">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={T.fullName[lang]}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[var(--sand)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={T.phone[lang]}
                  type="tel"
                  dir="ltr"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[var(--sand)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={T.city[lang]}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[var(--sand)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={T.address[lang]}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[var(--sand)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
              </div>

              {/* Order summary */}
              <div className="bg-[var(--sand)]/60 rounded-2xl p-4 space-y-2 text-sm">
                <p className="font-bold mb-1">{T.orderSummary[lang]}</p>
                <div className="flex justify-between">
                  <span>{T.subtotal[lang]}</span>
                  <span>{formatPrice(subtotal, lang)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{T.shipping[lang]}</span>
                  <span className={shipping === 0 ? 'text-[var(--success)] font-bold' : ''}>
                    {shipping === 0 ? (lang === 'ar' ? 'مجاني — 0 درهم' : 'Gratuite — 0 MAD') : formatPrice(shipping, lang)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[var(--accent)]/40 pt-2 font-bold text-base">
                  <span>{T.total[lang]}</span>
                  <span>{formatPrice(total, lang)}</span>
                </div>
              </div>

              {error && <p className="text-[var(--danger)] text-sm text-center font-semibold">{error}</p>}

              <button
                onClick={submit}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#25D366] text-white font-bold hover:brightness-105 transition"
              >
                <ShoppingBag className="w-5 h-5" />
                {T.confirmWhatsapp[lang]}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
