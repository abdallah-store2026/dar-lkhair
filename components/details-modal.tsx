'use client'

import { X, Droplets, Clock } from 'lucide-react'
import type { Product } from '@/lib/types'
import { useStore } from './store-context'
import { t, T, SEASON_LABELS } from '@/lib/i18n'

export function DetailsModal({ product, onClose, onOrder }: { product: Product; onClose: () => void; onOrder: () => void }) {
  const { lang } = useStore()
  const season = SEASON_LABELS[product.season] ?? SEASON_LABELS.all

  const notes = [
    { label: T.topNotes[lang], value: product.notes_top },
    { label: T.heartNotes[lang], value: product.notes_heart },
    { label: T.baseNotes[lang], value: product.notes_base },
  ].filter((n) => n.value)

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/60 animate-backdrop-in flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-[var(--cream)] w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto thin-scroll animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image_url}
            alt={lang === 'ar' ? product.name_ar : product.name_fr}
            className="w-full h-56 sm:h-64 object-cover rounded-t-3xl"
          />
          <button
            onClick={onClose}
            className="absolute top-3 end-3 p-2 rounded-full bg-white/90 hover:bg-white transition shadow"
            aria-label="close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--sand)] text-xs font-bold">{season[lang]}</span>
            <h3 className="font-lux text-2xl font-bold mt-2">{lang === 'ar' ? product.name_ar : product.name_fr}</h3>
            <p className="text-sm text-[var(--muted)]">{product.size_ml} ml</p>
          </div>

          {notes.length > 0 && (
            <div className="space-y-2">
              <p className="font-bold flex items-center gap-2 text-sm">
                <Droplets className="w-4 h-4 text-[var(--accent)]" />
                {T.olfactoryNotes[lang]}
              </p>
              {notes.map((n) => (
                <div key={n.label} className="flex gap-2 text-sm bg-white rounded-xl px-3 py-2 border border-[var(--sand)]">
                  <span className="font-semibold text-[var(--brand)] shrink-0">{n.label}:</span>
                  <span>{n.value}</span>
                </div>
              ))}
            </div>
          )}

          {product.longevity && (
            <div className="flex gap-2 items-start text-sm bg-white rounded-xl px-3 py-2 border border-[var(--sand)]">
              <Clock className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[var(--brand)]">{T.longevity[lang]}: </span>
                <span>{product.longevity}</span>
              </div>
            </div>
          )}

          <button
            onClick={onOrder}
            disabled={!product.in_stock}
            className={`w-full py-4 rounded-2xl font-bold text-white transition ${
              product.in_stock
                ? 'bg-[var(--brand)] hover:opacity-90'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {product.in_stock ? t('orderNow', lang) : t('outOfStock', lang)}
          </button>
        </div>
      </div>
    </div>
  )
}
