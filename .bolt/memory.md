# Project memory

## Product intent & audience

- "متجر دار العطر" (Dar Al-Atr Store): luxury bilingual (Arabic RTL / French LTR) e-commerce perfume store for Morocco, Next.js + Supabase.
- Currency: MAD (درهم). Cash-on-delivery (COD) with WhatsApp checkout is the core order flow; target Moroccan retail customers.
- Storefront intentionally has no category filters — clean, search-driven single catalog.

## Brand personality & voice

- Luxury, warm, and trustworthy; Arabic-first with full FR parity.
- Tone: elegant and reassuring; thank-you confirmation: "شكراً لثقتك! تم توجيهك للواتساب لتأكيد طلبيتك وسنتواصل معك قريباً".
- Bilingual copy convention: AR / FR pairs everywhere (UI, badges, reviews, trust badges).

## Visual design & UX direction

- Elegant Arabic typography via Google Fonts (Cairo or Tajawal); direction flips RTL/LTR instantly with the AR/FR two-letter switcher.
- Luxury aesthetic: image zoom-in hover on product cards, gentle pulse/bounce on the "اطلب الآن" button, subtle floating WhatsApp (one bottom corner) and Back-to-top ↑ (other corner) buttons.
- Product cards: image, name, size (ml), MAD price, optional strikethrough old price, optional badges (الأكثر طلباً 🔥 / جديد ✨ / عرض الباك 🎁). No per-card "add to cart" — only one prominent "اطلب الآن" button.
- Out-of-stock ("نفدت الكمية"): card badge, button animation stopped, ordering disabled.
- Modals: perfume details (season badge عطر شتوي ❄️/عطر صيفي ☀️/لجميع الفصول 🌸🍂, top/heart/base notes, longevity) and order modal (qty +/-, required name/phone/city, optional address, live summary with shipping: free if qty ≥ 2 or fee = 0).
- Header: announcement bar + search + AR/FR switcher + cart icon only; no admin gear icon.
- Sections: hero banner, product grid, آراء زبائننا (3 Moroccan testimonials, 5 stars), trust badges (COD / fast delivery / guaranteed quality), footer with Instagram/TikTok icons + discreet "الإدارة" link to /admin.

## Decisions, constraints & rationale

- Architecture: Next.js server component home page fetches fresh data per request (no build-time prerender, not a static export) so admin edits appear immediately; client storefront components handle interactivity. Supabase tables: `products` and `store_settings` (6 demo perfumes seeded).
- Deployment: Netlify. Fixed build by regenerating `pnpm-lock.yaml` after Supabase dep was added with a different package manager (Netlify uses frozen-lockfile installs) and removing the static `out` publish directory — the app uses Netlify's Next.js runtime as a server, not a static export.
- Admin panel at /admin is PIN-protected — keep the auth gate and secure storage of the credential in mind; never store or expose the PIN value in code/memory. Owner manages products (all fields incl. stock status) and settings (title, colors, hero, WhatsApp number, socials, shipping fee, Facebook Pixel ID with auto-injected Meta Pixel script).
- SEO: `<title>` and metadata dynamically reflect the configured store title (default "متجر دار العطر").
- Instant search filters client-side in real time on first keystroke, in either language, no submit button.
- lucide-react version lacks brand icons; Instagram glyph is inline SVG as workaround.
- Cart icon exists in header but is not yet wired to a multi-item cart; current flow is one perfume per WhatsApp order (typical Moroccan COD pattern).

## Open questions & assumptions

- Cart icon: should it become a real multi-item cart, or be hidden until cart functionality exists?
- Admin brand colors are stored but not yet applied live to the storefront theme — pending wiring.
- Admin form styling not yet matched to storefront luxury look.
- Shipping rule: free at qty ≥ 2 or when admin fee = 0; confirm whether other thresholds are wanted.
- Confirm final WhatsApp receiving number, social links, and real review content (currently demo/testimonial placeholders).