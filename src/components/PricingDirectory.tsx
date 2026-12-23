import Photo from './Photo'
import Link from 'next/link'
import styles from './PricingDirectory.module.css'

const items = [
  {
    index: '01',
    label: 'Professionals',
    description: 'Corporate, LinkedIn & business headshots.',
    href: '/professionals/pricing',
    photo: '/professional-gallery/business-headshot-woman-warm-smile-studio-light.jpg',
    alt: 'Headshot of a woman with short auburn curls in a red blazer, smiling warmly against a blue-grey background',
  },
  {
    index: '02',
    label: 'Actors',
    description: 'Theatrical headshots for casting, agents & auditions.',
    href: '/actors/pricing',
    photo: '/actor-gallery/actor-commercial-headshot-friendly-smile-toronto.jpg',
    alt: 'Headshot of a woman with short auburn hair and bangs in a white sleeveless top, touching her hair with a soft smile',
  },
  {
    index: '03',
    label: 'Teams',
    description: 'Group sessions for corporate & creative teams.',
    href: '/teams',
    photo: '/landing-images/linkedin-headshot-professional-toronto.jpg',
    alt: 'Headshot of a man with short curly hair in a grey checked blazer and white shirt, smiling broadly',
  },
]

export default function PricingDirectory() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <p className={styles.label}>Pricing</p>
        <h1 className={styles.heading}>
          CHOOSE YOUR SESSION<span className={styles.dot}>.</span>
        </h1>
        <p className={styles.subheading}>Every headshot session is a little different. Below you&apos;ll find pricing and packages for actors and professionals. Booking for a team? We&apos;ll put together a custom quote. Each session is designed around the kind of photos you need and the experience you want.</p>
      </div>

      <div className={styles.grid}>
        {items.map(({ index, label, description, href, photo, alt }) => (
          <Link key={index} href={href} className={styles.card}>
            <div className={styles.imageWrap}>
              <Photo
                src={photo}
                alt={alt}
                fill
                sizes="(max-width: 768px) 95vw, 30vw"
                className={styles.image}
              />
              <div className={styles.scrim} />
              <div className={styles.meta}>
                <span className={styles.index}>[{index}]</span>
                <div className={styles.labelRow}>
                  <span className={styles.cardLabel}>{label.toUpperCase()}</span>
                  <span className={styles.arrow} aria-hidden="true">→</span>
                </div>
                <span className={styles.description}>{description}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
