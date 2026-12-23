import Photo from './Photo'
import Link from 'next/link'
import styles from './Portfolios.module.css'

const items = [
  {
    index: '01',
    label: 'Professionals',
    description: 'Business, LinkedIn and creative headshots.',
    href: '/professionals/pricing',
    photo: '/professional-gallery/linkedin-headshot-professional-woman-studio.jpg',
    alt: 'Headshot of a woman with long wavy blonde hair in a grey blazer and white blouse, smiling softly against a grey background',
    overlay: true,
  },
  {
    index: '02',
    label: 'Actors',
    description: 'Theatrical headshots for casting, agents & auditions.',
    href: '/actors/pricing',
    photo: '/actor-gallery/actor-headshot-short-hair-studio-portrait.jpg',
    alt: 'Headshot of a woman with shoulder-length blonde hair and red lips in a black embroidered top against a rust background',
    overlay: true,
  },
  {
    index: '03',
    label: 'Teams',
    description: 'Group sessions for corporate & creative teams.',
    href: '/teams',
    photo: '/professional-gallery/corporate-headshot-man-beard-modern-studio.jpg',
    alt: 'Headshot of a man with a full beard and round glasses in a teal blazer and white shirt, smiling softly',
    overlay: true,
  },
]

export default function Portfolios() {
  return (
    <section className={styles.section}>
      <p className={styles.intro}>Which best describes you?</p>

      <div className={styles.grid}>
        {items.map(({ index, label, description, href, photo, alt, overlay }) => (
          <Link key={index} href={href} className={`${styles.card} ${overlay ? styles.cardOverlay : ''}`}>
            <div className={styles.imageWrap}>
              <Photo
                src={photo}
                alt={alt}
                fill
                sizes="(max-width: 768px) 95vw, 30vw"
                className={styles.image}
              />
              {overlay && (
                <div className={styles.meta}>
                  <span className={styles.index}>[{index}]</span>
                  <div className={styles.labelRow}>
                    <span className={styles.label}>{label}</span>
                    <span className={styles.arrow} aria-hidden="true">→</span>
                  </div>
                  <span className={styles.description}>{description}</span>
                </div>
              )}
            </div>
            {!overlay && (
              <div className={styles.meta}>
                <span className={styles.index}>[{index}]</span>
                <div className={styles.labelRow}>
                  <span className={styles.label}>{label}</span>
                  <span className={styles.arrow} aria-hidden="true">→</span>
                </div>
                <span className={styles.description}>{description}</span>
              </div>
            )}
          </Link>
        ))}
      </div>
    </section>
  )
}
