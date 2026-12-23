import ActorPricing from '@/components/ActorPricing'

export const metadata = {
  title: 'Actor Headshot Pricing Toronto',
  description: "See packages and pricing for actor headshots in Toronto with Calvin Thomas. We only photograph one actor per day, so you're never rushed.",
  openGraph: {
    title: 'Actor Headshot Pricing Toronto | Calvin Thomas Studio',
    description: "See packages and pricing for actor headshots in Toronto with Calvin Thomas. We only photograph one actor per day, so you're never rushed.",
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Calvin Thomas Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Actor Headshot Pricing Toronto | Calvin Thomas Studio',
    description: "See packages and pricing for actor headshots in Toronto with Calvin Thomas. We only photograph one actor per day, so you're never rushed.",
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: '/actors/pricing',
  },
}

export default function ActorPricingPage() {
  return <ActorPricing />
}
