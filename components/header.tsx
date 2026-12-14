'use client'

import { useState } from 'react'
import { Search, ShoppingCart, X } from 'lucide-react'
import { useStore } from './store-context'

export function Header({
  cartCount,
  search,
  setSearch,
  onCartClick,
}: {
  cartCount: number
  search: string
  setSearch: (s: string) => void
  onCartClick: () => void
}) {
  const { lang, setLang } = useStore()
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-[var(--cream)]/95 backdrop-blur border-b border-[var(--sand)]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 shrink-0">
            <span className="w-10 h-10 rounded-full bg-[var(--brand)] text-[var(--cream)] flex items-center justify-center font-lux text-lg font-bold">
              د
            </span>
            <span className="font-lux font-bold text-xl hidden sm:block">دار العطر</span>
          </a>

          {/* Instant search - desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'ar' ? 'ابحث عن عطرك المفضل...' : 'Rechercher votre parfum...'}
              className="w-full ps-10 pe-9 py-2.5 rounded-full bg-white border border-[var(--sand)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute end-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--espresso)]"
                aria-label="clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Instant search toggle - mobile */}
            <button
              onClick={() => setSearchOpen((v) => !v)}
              className="md:hidden p-2 rounded-full hover:bg-[var(--sand)] transition"
              aria-label="search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Language switcher — two letters */}
            <button
              onClick={() => setLang(lang === 'ar' ? 'fr' : 'ar')}
              className="h-9 px-3 rounded-full border border-[var(--brand)] text-[var(--brand)] text-sm font-bold hover:bg-[var(--brand)] hover:text-white transition"
              aria-label="switch language"
            >
              {lang === 'ar' ? 'FR' : 'AR'}
            </button>

            {/* Cart */}
            <button
              onClick={onCartClick}
              className="relative p-2 rounded-full hover:bg-[var(--sand)] transition"
              aria-label="cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -end-1 min-w-5 h-5 px-1 rounded-full bg-[var(--danger)] text-white text-xs flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Instant search - mobile */}
        {searchOpen && (
          <div className="md:hidden pb-3 relative">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
            <input
              type="text"
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'ar' ? 'ابحث عن عطرك المفضل...' : 'Rechercher votre parfum...'}
              className="w-full ps-10 pe-9 py-2.5 rounded-full bg-white border border-[var(--sand)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute end-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                aria-label="clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
