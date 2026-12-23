import Photo from './Photo'
import styles from './HeroV2.module.css'

export default function HeroV2() {
  return (
    <section className={styles.hero}>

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
          <Photo src="/landing-images/belle-neuspiel-toronto-actor.jpg" alt="Toronto actor headshot of a woman with long curly strawberry-blonde hair and a white tank top, leaning on the back of a wooden chair with a direct, unguarded gaze against a soft grey studio backdrop" fill sizes="(max-width: 768px) 100vw, 42vw" className={`${styles.photoImg} ${styles.d1}`} priority />
          <Photo src="/landing-images/charlie-carrick-toronto-headshot.jpg" alt="Toronto actor headshot of a man with dark curly hair, a full beard and blue eyes in a grey-green collared shirt, looking over his shoulder with an intense gaze against a dark moody backdrop" fill sizes="(max-width: 768px) 100vw, 42vw" className={`${styles.photoImg} ${styles.d2}`} priority />
          <Photo src="/professional-gallery/corporate-headshot-man-beard-modern-studio.jpg" alt="Headshot of a man with a full beard and round glasses in a teal blazer and white shirt, smiling softly" fill sizes="(max-width: 768px) 100vw, 42vw" className={`${styles.photoImg} ${styles.d3}`} priority />
          <Photo src="/landing-images/toronto-actress-headshot-studio-portrait.jpg" alt="Toronto actress studio portrait of a woman with short wavy brown hair and a nose ring in a sheer houndstooth blouse, with a direct self-assured look" fill sizes="(max-width: 768px) 100vw, 42vw" className={`${styles.photoImg} ${styles.d4}`} />
          <Photo src="/actor-gallery/theatrical-headshot-actor-arms-crossed-studio.jpg" alt="Close-up headshot of a man with short curly hair and a goatee in a grey T-shirt, with an intense gaze" fill sizes="(max-width: 768px) 100vw, 42vw" className={`${styles.photoImg} ${styles.d5}`} />
          <Photo src="/landing-images/business-headshot-woman-studio-portrait.jpg" alt="Toronto business headshot of a woman with wavy blonde hair in a white ruffled blouse, resting her chin on her hand with a warm smile against a soft grey studio background" fill sizes="(max-width: 768px) 100vw, 42vw" className={`${styles.photoImg} ${styles.d6}`} />
          <Photo src="/landing-images/actor-headshot-dark-background-toronto.jpg" alt="Toronto actor headshot of a young woman with long dark brown hair in a black V-neck top, gazing directly at the camera against a deep dark teal background" fill sizes="(max-width: 768px) 100vw, 42vw" className={`${styles.photoImg} ${styles.d7}`} />
          <Photo src="/professional-gallery/corporate-headshot-woman-layered-blazer-warm.jpg" alt="Headshot of a woman with long dark curls in a beige blazer and white top, smiling against a light grey background" fill sizes="(max-width: 768px) 100vw, 42vw" className={`${styles.photoImg} ${styles.d8}`} />
          <Photo src="/landing-images/toronto-film-actor-headshot-cinematic.jpg" alt="Cinematic Toronto film actor headshot of a man with short sandy hair and blue eyes, with a strong direct gaze against a gradient blue-grey background" fill sizes="(max-width: 768px) 100vw, 42vw" className={`${styles.photoImg} ${styles.d9}`} />
          <Photo src="/landing-images/performing-artist-headshot-toronto-studio.jpg" alt="Toronto performing artist headshot of a young woman with long dark wavy hair in a terracotta button-up shirt, smiling warmly against a soft grey studio background" fill sizes="(max-width: 768px) 100vw, 42vw" className={`${styles.photoImg} ${styles.d10}`} />
          <Photo src="/landing-images/toronto-artist-portrait-editorial-style-hype.jpg" alt="Toronto editorial portrait of a young woman with straight black hair in a textured green lace knit sweater and gold ear cuffs, seated against a raw concrete wall" fill sizes="(max-width: 768px) 100vw, 42vw" className={`${styles.photoImg} ${styles.d11}`} />
        </div>
      </div>

    </section>
  )
}
