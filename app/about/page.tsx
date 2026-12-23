import AboutHero from '@/components/AboutHero'
import AboutCalvin from '@/components/AboutCalvin'
import AboutGabi from '@/components/AboutGabi'
import BookingActions from '@/components/BookingActions'

export const metadata = {
  title: { absolute: 'Calvin Thomas & Gabriella Pirraglia | Toronto Photographers' },
  description: 'Meet Calvin Thomas and Gabriella Pirraglia, the Toronto photographers behind Calvin Thomas Studio. Natural, modern headshots and relaxed, fun sessions.',
  openGraph: {
    title: 'Calvin Thomas & Gabriella Pirraglia | Toronto Photographers',
    description: 'Meet Calvin Thomas and Gabriella Pirraglia, the Toronto photographers behind Calvin Thomas Studio. Natural, modern headshots and relaxed, fun sessions.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Calvin Thomas Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calvin Thomas & Gabriella Pirraglia | Toronto Photographers',
    description: 'Meet Calvin Thomas and Gabriella Pirraglia, the Toronto photographers behind Calvin Thomas Studio. Natural, modern headshots and relaxed, fun sessions.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: '/about',
  },
}

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutCalvin />
      <AboutGabi />
      <BookingActions placement="about" />
    </main>
  )
}
