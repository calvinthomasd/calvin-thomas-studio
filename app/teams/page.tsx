import CorporatePricing from '@/components/CorporatePricing'

export const metadata = {
  title: 'Corporate & Team Headshots Toronto',
  description: 'We bring our studio to your office. Consistent, polished team headshots across Toronto and the GTA. Tell us about your team for a custom quote.',
  openGraph: {
    title: 'Corporate & Team Headshots Toronto | Calvin Thomas Studio',
    description: 'We bring our studio to your office. Consistent, polished team headshots across Toronto and the GTA. Tell us about your team for a custom quote.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Calvin Thomas Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corporate & Team Headshots Toronto | Calvin Thomas Studio',
    description: 'We bring our studio to your office. Consistent, polished team headshots across Toronto and the GTA. Tell us about your team for a custom quote.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: '/teams',
  },
}

export default function TeamsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://calvinthomas.ca/teams',
    name: 'Corporate & Team Headshots Toronto',
    description: 'On-location corporate headshot photography for teams and companies throughout Toronto and the GTA.',
    provider: {
      '@type': 'LocalBusiness',
      '@id': 'https://calvinthomas.ca',
      name: 'Calvin Thomas Studio',
    },
    areaServed: { '@type': 'City', name: 'Toronto' },
    serviceType: 'Photography',
    url: 'https://calvinthomas.ca/teams',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CorporatePricing />
    </>
  )
}
