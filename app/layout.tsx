import type { Metadata, Viewport } from 'next'
import { Inter, Inter_Tight, Playfair_Display, Anton } from 'next/font/google'
import Script from 'next/script'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import './globals.css'

const GA_ID = 'G-FTW325EGLH'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '700', '800'],
  display: 'swap',
  // Barely used at the top of a page, so don't let it compete with the main photo.
  preload: false,
})

const interTight = Inter_Tight({
  variable: '--font-inter-tight',
  subsets: ['latin'],
  weight: ['300', '400', '500', '700', '900'],
  display: 'swap',
})

const anton = Anton({
  variable: '--font-anton',
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
})

// Only used for film titles on the About page, so it isn't preloaded.
const playfairItalic = Playfair_Display({
  variable: '--font-playfair-italic',
  subsets: ['latin'],
  style: ['italic'],
  weight: ['400', '700'],
  display: 'swap',
  preload: false,
})


export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#e9e6dd',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://calvinthomas.ca'), // ← update to your real domain
  title: {
    default: 'Calvin Thomas Studio — Toronto Headshot Photographer',
    template: '%s | Calvin Thomas Studio',
  },
  description:
    'Premium headshot and portrait photography in Toronto for actors, business professionals, and corporate teams. Relaxed sessions, real results.',
  keywords: [
    'Toronto headshot photographer',
    'professional headshots Toronto',
    'actor headshots Toronto',
    'corporate headshots',
    'business portrait photography',
    'LinkedIn headshots Toronto',
    'Calvin Thomas Studio',
  ],
  authors: [{ name: 'Calvin Thomas Studio' }],
  creator: 'Calvin Thomas Studio',
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    siteName: 'Calvin Thomas Studio',
    title: 'Calvin Thomas Studio — Toronto Headshot Photographer',
    description:
      'Headshots that feel real. Photos that get you noticed. Premium portrait photography in Toronto.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Calvin Thomas Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calvin Thomas Studio — Toronto Headshot Photographer',
    description:
      'Headshots that feel real. Photos that get you noticed. Premium portrait photography in Toronto.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${interTight.variable} ${playfair.variable} ${playfairItalic.variable} ${anton.variable} antialiased`}>
          <Nav />
          {children}
          <Footer />
          {process.env.NODE_ENV === 'production' && (
            <>
              <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                strategy="afterInteractive"
              />
              <Script id="google-analytics" strategy="afterInteractive">
                {`
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}');
                `}
              </Script>
            </>
          )}
        </body>
    </html>
  )
}
