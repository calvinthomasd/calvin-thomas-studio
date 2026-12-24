import { getImageProps } from 'next/image'
import { preload } from 'react-dom'
import Photo, { PHOTO_QUALITY } from './Photo'
import HeroPhonePhotos from './HeroPhonePhotos'
import { heroPhotos, phonePhotos } from './heroPhotos'
import { HERO_DESKTOP_SIZES, HERO_PHONE_SIZES } from './heroSizes'
import styles from './HeroV2.module.css'

// Fetches a photo early, but only on the screens that show it.
function preloadPhoto(src: string, sizes: string, media: string) {
  const { props } = getImageProps({ src, alt: '', fill: true, sizes, quality: PHOTO_QUALITY })
  preload(props.src, { as: 'image', imageSrcSet: props.srcSet, imageSizes: sizes, fetchPriority: 'high', media })
}

export default function HeroV2() {
  preloadPhoto(phonePhotos[0].src, HERO_PHONE_SIZES, '(max-width: 900px)')
  heroPhotos.slice(0, 3).forEach(({ src }) => preloadPhoto(src, HERO_DESKTOP_SIZES, '(min-width: 900.02px)'))

  return (
    <section className={styles.hero}>

      <HeroPhonePhotos />

      <div className={styles.text}>
        <h1 className={styles.headline}>
          <span className={`${styles.label} ${styles.headlineLabel}`}>Toronto Headshots &amp; Portraits</span>{' '}
          <span className={styles.headlineWord}>CALVIN</span>{' '}
          <span className={`${styles.headlineWord} ${styles.headlineWordThomas}`}>THOMAS</span>{' '}
          <span className={styles.headlineWord}>STUDIO<span className={styles.dot}>.</span></span>
        </h1>
        <p className={`${styles.label} ${styles.audience}`}>Actors, Professionals &amp; Teams</p>
      </div>

      <div className={styles.photoFrame}>
        <div className={styles.photoInner}>
          {heroPhotos.map(({ src, alt }, i) => (
            <Photo
              key={src}
              src={src}
              alt={alt}
              fill
              sizes={HERO_DESKTOP_SIZES}
              fetchPriority={i < 3 ? 'high' : undefined}
              className={`${styles.photoImg} ${styles[`d${i + 1}`]}`}
            />
          ))}
        </div>
      </div>

    </section>
  )
}
