import Photo from './Photo'
import styles from './About.module.css'

const items = [
  {
    index: '01',
    label: 'The Process.',
    text: "Once we understand your needs, we take care of everything. From lighting decisions, to background suggestions, to posing direction, we ensure you can focus on the one thing that matters: being yourself in front of the camera. No stiff poses and no experience necessary.",
    photo: '/landing-images/corporate-headshot-team-lead-confident-toronto-business.jpg',
    alt: 'Portrait of a woman with long dark hair in a camel blazer and white shirt against a rust background',
  },
  {
    index: '02',
    label: 'The Photos.',
    text: "We're always pushing our style forward by experimenting with lighting, composition, and mood to create headshots that actually stand out. Our goal is to capture the version of you that is honest and confident and in a style that looks modern and uniquely yours.",
    photo: '/actor-gallery/film-actor-headshot-moody-cinematic-portrait.jpg',
    alt: 'Headshot of a man with short dark hair and a goatee in an open navy jacket against a pale background',
  },
  {
    index: '03',
    label: 'The Studio.',
    text: "A wide range of lighting setups and backdrops gives us the flexibility to build multiple looks in a single session. A sharp, polished portrait for LinkedIn and a warmer seated shot for your personal brand can come from the same session.",
    photo: '/landing-images/toronto-artist-portrait-editorial-style-hype.jpg',
    alt: 'Toronto editorial-style portrait of a young woman with straight black hair wearing a textured green lace knit sweater and layered gold ear cuffs, seated with a quietly assured expression against a raw concrete wall',
  },
]

export default function About() {
  return (
    <section className={styles.about}>
      {items.map((item) => (
        <div key={item.index} className={styles.row}>
          <div className={styles.meta}>
            <span className={styles.index}>[{item.index}]</span>
            <span className={styles.label}>{item.label}</span>
          </div>
          <p className={styles.text}>{item.text}</p>
          <div className={styles.imageWrap}>
            <Photo
              src={item.photo}
              alt={item.alt}
              fill
              style={{ objectFit: 'cover', objectPosition: 'center' }}
              sizes="(max-width: 768px) 100vw, 28vw"
            />
          </div>
        </div>
      ))}
    </section>
  )
}
