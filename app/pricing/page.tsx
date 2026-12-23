import PricingDirectory from '@/components/PricingDirectory'

export const metadata = {
  title: 'Headshot Pricing Toronto',
  description: "Compare headshot pricing for actors and professionals at our Toronto studio. Booking for a team? We'll put together a custom quote.",
  openGraph: {
    title: 'Headshot Pricing Toronto | Calvin Thomas Studio',
    description: "Compare headshot pricing for actors and professionals at our Toronto studio. Booking for a team? We'll put together a custom quote.",
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Calvin Thomas Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Headshot Pricing Toronto | Calvin Thomas Studio',
    description: "Compare headshot pricing for actors and professionals at our Toronto studio. Booking for a team? We'll put together a custom quote.",
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: '/pricing',
  },
}

export default function PricingPage() {
  return (
    <main>
      <PricingDirectory />
    </main>
  )
}
