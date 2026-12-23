import ProfessionalPricing from '@/components/ProfessionalPricing'

export const metadata = {
  title: 'Professional Headshot Pricing Toronto',
  description: 'See packages and pricing for professional headshots in Toronto with Gabriella or Calvin. Every package includes retouching, and you keep every photo.',
  openGraph: {
    title: 'Professional Headshot Pricing Toronto | Calvin Thomas Studio',
    description: 'See packages and pricing for professional headshots in Toronto with Gabriella or Calvin. Every package includes retouching, and you keep every photo.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Calvin Thomas Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Professional Headshot Pricing Toronto | Calvin Thomas Studio',
    description: 'See packages and pricing for professional headshots in Toronto with Gabriella or Calvin. Every package includes retouching, and you keep every photo.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: '/professionals/pricing',
  },
}

export default function ProfessionalPricingPage() {
  return <ProfessionalPricing />
}
