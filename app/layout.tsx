import type { Metadata } from 'next'
import { Cairo, Playfair_Display } from 'next/font/google'
import './globals.css'
import { getSettings } from '@/lib/server-data'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-playfair',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings()
  const title = settings?.store_title || 'متجر دار العطر'
  return {
    title,
    description:
      'دار العطر — عطور فاخرة أصلية بأسعار مناسبة. الدفع عند الاستلام وتوصيل سريع لجميع المدن المغربية. Parfums de luxe, paiement à la livraison partout au Maroc.',
    keywords: ['عطور', 'دار العطر', 'parfum Maroc', 'perfume Morocco', 'عطر أصلي'],
    openGraph: { title, type: 'website' },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  const pixelId = settings?.facebook_pixel_id?.trim()
  const dir = 'rtl'

  return (
    <html lang="ar" dir={dir} className={`${cairo.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Playfair+Display:wght@600;700&display=swap"
          rel="stylesheet"
        />
        {pixelId ? (
          <>
            <script
              dangerouslySetInnerHTML={{
                __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${pixelId.replace(/'/g, '')}');fbq('track', 'PageView');`,
              }}
            />
            <noscript>
              <img
                height="1"
                width="1"
                style={{ display: 'none' }}
                alt=""
                src={`https://www.facebook.com/tr?id=${pixelId.replace(/[^0-9]/g, '')}&ev=PageView&noscript=1`}
              />
            </noscript>
          </>
        ) : null}
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
