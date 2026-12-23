import BookingsPage from '@/components/BookingsPage'

export const metadata = {
  title: 'Book a Headshot Session in Toronto',
  description: 'Book your headshot or portrait session at 1520 Dundas St W, Toronto. View our calendar and reserve your spot, or get in touch.',
  openGraph: {
    title: 'Book a Headshot Session in Toronto | Calvin Thomas Studio',
    description: 'Book your headshot or portrait session at 1520 Dundas St W, Toronto. View our calendar and reserve your spot, or get in touch.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Calvin Thomas Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Book a Headshot Session in Toronto | Calvin Thomas Studio',
    description: 'Book your headshot or portrait session at 1520 Dundas St W, Toronto. View our calendar and reserve your spot, or get in touch.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: '/bookings',
  },
}

export default function Bookings() {
  return <BookingsPage />
}
