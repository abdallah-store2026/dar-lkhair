'use client'

import { useStore } from './store-context'
import type { Product } from '@/lib/types'
import { t, formatPrice, BADGE_LABELS } from '@/lib/i18n'

export function ProductCard({
  product,
  onDetails,
  onOrder,
}: {
  product: Product
  onDetails: () => void
  onOrder: () => void
}) {
  const { lang } = useStore()
  const name = lang === 'ar' ? product.name_ar : product.name_fr
  const badge = product.badge ? BADGE_LABELS[product.badge] : null

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-[var(--sand)] shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {/* Image */}
      <div className="product-img-wrap relative cursor-pointer" onClick={onDetails}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image_url}
          alt={name}
          loading="lazy"
          className="product-img w-full aspect-square object-cover"
        />
        <div className="absolute top-3 start-3 flex flex-col gap-1.5">
          {badge && (
            <span className="px-3 py-1 rounded-full bg-[var(--espresso)]/85 text-white text-xs font-bold shadow">
              {badge[lang]}
            </span>
          )}
          {product.old_price && product.old_price > product.price && (
            <span className="px-3 py-1 rounded-full bg-[var(--danger)] text-white text-xs font-bold shadow">
              -{Math.round(((product.old_price - product.price) / product.old_price) * 100)}%
            </span>
          )}
          {!product.in_stock && (
            <span className="px-3 py-1 rounded-full bg-[var(--danger)] text-white text-xs font-bold shadow">
              {t('outOfStock', lang)}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1 text-center">
        <h3
          className="font-bold text-base cursor-pointer hover:text-[var(--brand)] transition leading-snug"
          onClick={onDetails}
        >
          {name}
        </h3>
        <p className="text-xs text-[var(--muted)] mt-0.5">{product.size_ml} ml</p>

        <div className="mt-2 flex items-center justify-center gap-2 flex-wrap">
          <span className="font-lux font-bold text-xl text-[var(--brand)]">{formatPrice(product.price, lang)}</span>
          {product.old_price && product.old_price > product.price && (
            <span className="text-sm text-[var(--muted)] line-through">{formatPrice(product.old_price, lang)}</span>
          )}
        </div>

        <div className="mt-auto pt-4">
          <button
            onClick={onOrder}
            disabled={!product.in_stock}
            className={`w-full py-3 rounded-2xl font-bold text-base transition ${
              product.in_stock
                ? 'animate-order-btn bg-[var(--brand)] text-white hover:opacity-90'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {product.in_stock ? t('orderNow', lang) : t('outOfStock', lang)}
          </button>
        </div>
      </div>
    </div>
  )
}
