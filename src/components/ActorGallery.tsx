'use client'

import Photo from './Photo'
import { useEffect, useRef, useState, useCallback } from 'react'
import styles from './ActorGallery.module.css'

const images: { src: string; alt: string }[] = [
   {
    src: '/actor-gallery/theatrical-headshot-serious-expression-studio.jpg',
    alt: 'Theatrical studio headshot of a young woman with long box braids, a nose ring, and a diamond stud earring, wearing a white collared top, with a calm and direct expression against a dark teal background',
  },
    {
    src: '/actor-gallery/actor-headshot-button-up-shirt-studio-light.jpg',
    alt: 'Actor headshot of a middle-aged man with short sandy hair and blue eyes wearing a dark teal button-up shirt, with a strong direct gaze against a soft grey studio background',
  },
   {
    src: '/actor-gallery/toronto-actor-headshot-modern-studio-editorial.jpg',
    alt: 'Headshot of a woman with a wavy brown bob and an olive shirt, with a calm gaze against a soft blue-grey background',
  },
  {
    src: '/actor-gallery/actress-headshot-soft-lighting-toronto-portrait.jpg',
    alt: 'Woman with long auburn hair and bangs in a striped blouse, resting her cheek on her hand in soft window light',
  },
  {
    src: '/actor-gallery/toronto-actress-headshot-commercial-smile.jpg',
    alt: 'Toronto actress headshot of a woman with long dark hair, a nose ring, and gold hoop earrings, wearing an off-shoulder black top and looking directly at the camera with a quietly intense expression against a warm grey background',
  },
  {
    src: '/actor-gallery/voice-actor-headshot-approachable-look.jpg',
    alt: 'Headshot of a woman with dark curls in a navy ribbed top, looking over her shoulder against a dark blue background',
  },
  {
    src: '/actor-gallery/actor-gta-headshots-hamilton.jpg',
    alt: 'Toronto headshot of a man with wavy brown hair in a green button-up shirt against a rust background',
  },
   {
    src: '/actor-gallery/toronto-actor-headshot-leather-jacket-urban.jpg',
    alt: 'Headshot of a man with short curly brown hair in a black leather jacket against a dark blue background',
  },
    {
    src: '/actor-gallery/actor-commercial-headshot-friendly-smile.jpg',
    alt: 'Headshot of a man with dark curly hair and light stubble in a dark shirt, smiling slightly against a dark background',
  },
   {
    src: '/actor-gallery/actor-headshot-white-tshirt-clean-backdrop.jpg',
    alt: 'Portrait of a woman with long blonde hair and bangs in a black sleeveless top, standing against a grey background',
  },
  {
    src: '/actor-gallery/toronto-actor-headshot-natural-light-studio.jpg',
    alt: 'Toronto actor headshot of a young woman with short auburn hair and freckles, glancing back over her shoulder with a curious expression against a soft light background',
  },
  {
    src: '/actor-gallery/actor-headshot-close-crop-intense-gaze.jpg',
    alt: 'Close-crop actor headshot of a young woman with curly dark hair, gold hoop earrings, and a delicate necklace, wearing a white tank top with a calm, direct gaze against a soft grey backdrop',
  },
    {
    src: '/actor-gallery/toronto-headshot-bearded-actor-intense-look.jpg',
    alt: 'Portrait of a bearded man in a cream sweater, leaning forward on folded arms against a dark background',
  },
  {
    src: '/actor-gallery/toronto-film-actor-headshot-cinematic-tones.jpg',
    alt: 'Toronto film actor headshot of a woman with long dark wavy hair wearing a black sleeveless V-neck top, with bold brows and a composed expression against a dark cinematic teal backdrop',
  },
   {
    src: '/actor-gallery/actress-headshot-soft-smile-cream-backdrop.jpg',
    alt: 'Headshot of a woman with long brown curls in a white top, leaning forward with a direct gaze against a grey background',
  },
  {
    src: '/actor-gallery/theatrical-headshot-dramatic-lighting-dark-backdrop.jpg',
    alt: 'Portrait of a man with dark curly hair in a white tank top, looking off to one side against a rust-brown background',
  },
  {
    src: '/actor-gallery/toronto-theatre-actor-headshot-moody-lighting.jpg',
    alt: 'Black and white portrait of a woman with long dark wavy hair, resting her chin on her hand against a dark background',
  },
  {
    src: '/actor-gallery/actor-casting-headshot-neutral-expression.jpg',
    alt: 'Headshot of a woman with a strawberry-blonde bob in a rust-orange ribbed top against a matching rust background',
  },
  {
    src: '/actor-gallery/actress-headshot-soft-studio-light-warm.jpg',
    alt: 'Actress headshot of a young woman with long dark hair glancing back over her shoulder with a soft smile, wearing a grey t-shirt against a bright teal studio backdrop',
  },
  {
    src: '/actor-gallery/toronto-actor-headshot-confident-expression-clean.jpg',
    alt: 'Toronto actor headshot of a woman with long blonde hair and blue eyes wearing a black top, with a composed and direct expression against a deep dark studio background',
  },
  {
    src: '/actor-gallery/toronto-voice-actor-headshot-approachable-look.jpg',
    alt: 'Toronto voice actor headshot of a man with short hair wearing an olive ribbed polo, with a strong, steady gaze against a dark teal studio background',
  },
  {
    src: '/actor-gallery/actor-headshot-grey-backdrop-relaxed-expression.jpg',
    alt: 'Actor headshot of a young woman with long dark wavy hair wearing a terracotta shirt over a white top, beaming with a wide natural smile against a warm grey backdrop',
  },
  {
    src: '/actor-gallery/toronto-singer-headshot-warm-studio-light.jpg',
    alt: 'Toronto singer headshot of a young woman with long auburn hair wearing a deep blue long-sleeve top, seated with hands clasped and a calm, direct expression against a soft warm grey studio background',
  },
  {
    src: '/actor-gallery/actor-dramatic-headshot-black-background-close.jpg',
    alt: 'Dramatic actor headshot of a man with a full beard wearing a navy blazer over a light blue shirt, hands clasped, with a commanding and intense gaze against a deep textured blue-black background',
  },
  {
    src: '/actor-gallery/actor-headshot-natural-makeup-studio-portrait.jpg',
    alt: 'Studio actor headshot of a woman with box braids wearing a white puff-sleeve top, resting her chin on her hand with a serene expression, shot in black and white against a soft light backdrop',
  },
  {
    src: '/actor-gallery/film-actor-headshot-moody-cinematic-portrait.jpg',
    alt: 'Headshot of a man with short dark hair and a goatee in an open navy jacket against a pale background',
  },
  {
    src: '/actor-gallery/toronto-performing-artist-headshot-studio.jpg',
    alt: 'Toronto performing artist headshot of a young woman with wavy auburn hair, freckles, and a nose ring, wearing a multicoloured knit sweater and glancing back over her shoulder with a soft gaze against a neutral grey background',
  },
  {
    src: '/actor-gallery/actor-commercial-headshot-friendly-smile-toronto.jpg',
    alt: 'Headshot of a woman with short auburn hair and bangs in a white sleeveless top, touching her hair with a soft smile',
  },
  {
    src: '/actor-gallery/actress-headshot-curly-hair-natural-expression.jpg',
    alt: 'Actor headshot of a young man with dark wavy hair wearing a black t-shirt, looking over his shoulder with a calm, composed expression against a mottled sage-green studio backdrop',
  },
  {
    src: '/actor-gallery/toronto-actor-headshot-warm-smile-natural.jpg',
    alt: 'Toronto actor headshot of a young man with dark hair wearing a sherpa-collar denim jacket over a white t-shirt, laughing naturally with eyes closed against a bold warm amber-red background',
  },
  {
    src: '/actor-gallery/toronto-theatre-actor-headshot-editorial-style.jpg',
    alt: 'Portrait of a bald man with a beard in a mustard shirt, leaning forward with folded arms and a slight smile',
  },
  {
    src: '/actor-gallery/theatrical-headshot-warm-tones-brown-backdrop.jpg',
    alt: 'Portrait of a woman with long curly auburn hair in a sheer olive blouse, seated against a dark grey background',
  },
  {
    src: '/actor-gallery/toronto-actor-casting-headshot-charcoal-backdrop.jpg',
    alt: 'Toronto actor casting headshot of a woman with close-cropped hair wearing a mustard yellow textured shirt, with a calm and quietly intense expression against a dark charcoal-teal backdrop',
  },
  {
    src: '/actor-gallery/actor-headshot-short-hair-studio-portrait.jpg',
    alt: 'Headshot of a woman with shoulder-length blonde hair and red lips in a black embroidered top against a rust background',
  },
  {
    src: '/actor-gallery/actress-theatrical-headshot-long-hair-studio.jpg',
    alt: 'Theatrical actress headshot of a young woman with long auburn hair wearing a green jacket, with a soft approachable expression against a clean light grey studio background',
  },
  {
    src: '/actor-gallery/actress-commercial-headshot-warm-brown-tones.jpg',
    alt: 'Actress commercial headshot of a woman with long straight brown hair wearing an open-knit off-shoulder dark sweater, hand raised to her head with a relaxed half-smile against a dark moody blue-grey backdrop',
  },
  {
    src: '/actor-gallery/actress-dramatic-headshot-dark-hair-moody.jpg',
    alt: 'Dramatic actress headshot of a woman with long dark hair, layered gold earrings, and a small neck tattoo, wearing a sheer burgundy blouse with a steady and intense gaze against a deep teal studio background',
  },
  {
    src: '/actor-gallery/actress-headshot-black-turtleneck-editorial.jpg',
    alt: 'Editorial actor headshot of a young man with dark curly hair wearing a sage green turtleneck, with a soft natural expression and a small earring against a dark moody studio background',
  },
  {
    src: '/actor-gallery/toronto-actor-headshot-confident-smile-grey.jpg',
    alt: 'Toronto actor headshot of a man with short curly hair, a neat goatee, and a small hoop earring, wearing a dark navy shirt and looking back over his shoulder with a composed expression against a clean light grey background',
  },
  {
    src: '/actor-gallery/actress-headshot-hand-to-face-contemplative.jpg',
    alt: 'Portrait of a man with tousled hair in a navy shirt and ripped jeans, seated with one hand at his neck',
  },
  {
    src: '/actor-gallery/actor-commercial-headshot-black-and-white.jpg',
    alt: 'Black and white commercial actor headshot of a man with slicked-back hair and a thick moustache, cradling his face in both hands with lace-cuffed sleeves and a ring, gazing upward with a theatrical expression against a light background',
  },
  {
    src: '/actor-gallery/toronto-actor-headshot-side-lighting-dramatic.jpg',
    alt: 'Toronto actor headshot of a young woman with wavy auburn hair wearing an olive green tank top, looking back over her shoulder with a direct, cool expression against a warm amber-red background',
  },
  {
    src: '/actor-gallery/toronto-actoress-headshot-natural-expression-light.jpg',
    alt: 'Headshot of a woman with straight dark hair in a light blue striped shirt, with a calm gaze against a grey background',
  },
  {
    src: '/actor-gallery/theatrical-headshot-actor-arms-crossed-studio.jpg',
    alt: 'Close-up headshot of a man with short curly hair and a goatee in a grey T-shirt, with an intense gaze',
  },
  {
    src: '/actor-gallery/toronto-actor-headshot-warm-natural-tones.jpg',
    alt: 'Toronto actor headshot of a young man with shaggy dark hair and a beard, wearing a white t-shirt under a black leather jacket, with a relaxed and natural expression against a dark moody background',
  },
  {
    src: '/actor-gallery/actress-headshot-dark-background-editorial-toronto.jpg',
    alt: 'Headshot of a woman with blonde hair tied back in a black tank top against a dark teal background',
  },
  {
    src: '/actor-gallery/actress-commercial-headshot-bright-natural-light.jpg',
    alt: 'Portrait of a woman with long auburn hair in a dark jacket, seated in a beam of soft light and looking off to one side',
  },
  {
    src: '/actor-gallery/toronto-actor-headshot-three-quarter-profile.jpg',
    alt: 'Portrait of a man with dark wavy hair in a burgundy shirt, one hand raised to his face against a dark background',
  },
  {
    src: '/actor-gallery/theatrical-headshot-bearded-actor-intense-look.jpg',
    alt: 'Headshot of a man with dark curly hair and stubble in a bright blue corduroy shirt, with a relaxed half-smile',
  },
  {
    src: '/actor-gallery/toronto-actor-headshot-natural-expression-light.jpg',
    alt: 'Headshot of a woman with long wavy blonde hair in a sage off-shoulder top against a soft green background',
  },
  {
    src: '/actor-gallery/actress-headshot-blonde-hair-soft-lighting.jpg',
    alt: 'Headshot of a woman with wavy brown hair and blue eyes in a red and blue plaid shirt, smiling softly',
  },
  {
    src: '/actor-gallery/toronto-actor-portfolio-headshot-signature-style.jpg',
    alt: 'Toronto headshot of a woman with long dark wavy hair in a black top, with a steady gaze against a dark background',
  },
  {
    src: '/actor-gallery/actor-commercial-headshot-white-sweater-warm.jpg',
    alt: 'Headshot of a man with short brown hair in a white crew-neck top, smiling slightly against a pale background',
  },
  {
    src: '/actor-gallery/toronto-film-actress-headshot-dramatic-portrait.jpg',
    alt: 'Headshot of a woman with long dark hair in a draped red top, smiling softly against a dark blue background',
  },
  {
    src: '/actor-gallery/toronto-actra-actor-photography.jpg',
    alt: 'Headshot of a man with a shaved head in a denim jacket and dark T-shirt, with a slight smirk and narrowed eyes',
  },
  {
    src: '/actor-gallery/theatrical-headshot-expressive-close-crop.jpg',
    alt: 'Close-up headshot of a woman with red hair tied back in a red shirt, with wide eyes and a serious expression',
  },
  {
    src: '/actor-gallery/actor-headshot-studio-soft-tones-editorial.jpg',
    alt: 'Headshot of a bald man with a short grey beard in a blue blazer and white shirt against a dark teal background',
  },
  {
    src: '/actor-gallery/toronto-actor-headshot-natural-studio-portrait.jpg',
    alt: 'Portrait of a woman with long dark wavy hair in a purple satin shirt, looking over her shoulder',
  },
  {
    src: '/actor-gallery/actress-theatrical-headshot-moody-backdrop-toronto.jpg',
    alt: 'Black and white portrait of a man with grey hair in a black turtleneck, smirking with his hand against his face',
  },
  {
    src: '/actor-gallery/actor-casting-headshot-warm-cinematic-light.jpg',
    alt: 'Portrait of a woman with long brown hair in a dark denim jacket, resting her head on her hand against a dark background',
  },
  {
    src: '/actor-gallery/toronto-actress-headshot-editorial-confident.jpg',
    alt: 'Black and white portrait of a person with short dark curls and a nose ring, laughing with one hand on their chest',
  },
  {
    src: '/actor-gallery/actor-headshot-dramatic-portrait-toronto-studio.jpg',
    alt: 'Headshot of a person with short curly brown hair and blue eyes in a dark jacket over a navy T-shirt',
  },
  {
    src: '/actor-gallery/toronto-actress-commercial-headshot-bright-natural.jpg',
    alt: 'Portrait of a woman with short auburn hair in a sheer dotted black blouse, leaning forward against a dark grey background',
  },
  {
    src: '/actor-gallery/theatrical-actor-headshot-close-crop-expressive.jpg',
    alt: 'Portrait of a person with short dark hair in a white shirt and striped brown tie, hands on hips',
  },
  {
    src: '/actor-gallery/toronto-actor-headshot-warm-studio-confident.jpg',
    alt: 'Portrait of a woman in a bright blue sweater, smiling behind both hands against a grey background',
  },
  {
    src: '/actor-gallery/theatrical-headshot-actress-dramatic-close-crop.jpg',
    alt: 'Headshot of a woman with short wavy red hair in a black top, with a slight smile against a grey background',
  },
  {
    src: '/actor-gallery/actor-casting-headshot-natural-expression-toronto.jpg',
    alt: 'Headshot of a woman with long dark hair in a white off-shoulder top against a dark background',
  },
  {
    src: '/actor-gallery/toronto-actor-headshot-studio-natural-warm-tones.jpg',
    alt: 'Portrait of a man in a cream ribbed T-shirt, smiling softly with his cheek resting on his hand',
  },
]

export default function ActorGallery() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const prev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length))
  }, [])

  const next = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % images.length))
  }, [])

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Escape') closeLightbox()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIndex, prev, next, closeLightbox])

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightboxIndex])

  return (
    <>
      <section className={styles.gallery}>
        <div className={styles.grid}>
          {images.map((img, i) => (
            <div
              key={i}
              className={styles.item}
              ref={(el) => { itemRefs.current[i] = el }}
              onClick={() => setLightboxIndex(i)}
            >
              <Photo
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 340px"
                loading="lazy"
                className={styles.image}
              />
            </div>
          ))}
        </div>
      </section>

      {lightboxIndex !== null && (
        <div className={styles.overlay} onClick={closeLightbox}>
          <button className={styles.lbPrev} onClick={(e) => { e.stopPropagation(); prev() }} aria-label="Previous">&#8592;</button>

          <div className={styles.lbImageWrap} onClick={(e) => e.stopPropagation()}>
            <Photo
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].alt}
              fill
              sizes="100vw"
              className={styles.lbImage}
              priority
            />
          </div>

          <button className={styles.lbNext} onClick={(e) => { e.stopPropagation(); next() }} aria-label="Next">&#8594;</button>

          <button className={styles.lbClose} onClick={closeLightbox} aria-label="Close">&#x2715;</button>
        </div>
      )}
    </>
  )
}
