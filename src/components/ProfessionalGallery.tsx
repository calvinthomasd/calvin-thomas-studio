'use client'

import Photo from './Photo'
import { useEffect, useRef, useState, useCallback } from 'react'
import styles from './ProfessionalGallery.module.css'

const images: { src: string; alt: string }[] = [
  {
    src: '/professional-gallery/professional-headshot-woman-blazer-grey-backdrop.jpg',
    alt: 'Portrait of a woman with long blonde hair in a brown blazer and white top, smiling against a beige background',
  },
  {
    src: '/professional-gallery/executive-portrait-polished-toronto-dark.jpg',
    alt: 'Portrait of a woman with short blonde hair in a black turtleneck, with a direct gaze against a soft grey background',
  },
    {
    src: '/professional-gallery/attorney-headshot-studio-portrait-toronto.jpg',
    alt: 'Portrait of a man with short dark hair in a navy blazer and white shirt, seated against a grey background',
  },
    {
    src: '/professional-gallery/woman-side-profile-editorial.jpg',
    alt: 'Portrait of a woman with long straight black hair in a black tank top, arms folded, with a soft smile',
  },
  {
    src: '/professional-gallery/executive-headshot-woman-blue-blouse-professional.jpg',
    alt: 'Portrait of a woman with wavy red hair and bangs in a denim jacket, laughing and looking off to one side',
  },
  {
    src: '/professional-gallery/linkedin-headshot-professional-woman-studio.jpg',
    alt: 'Headshot of a woman with long wavy blonde hair in a grey blazer and white blouse, smiling softly against a grey background',
  },
  {
    src: '/professional-gallery/toronto-corporate-portrait-natural-light.jpg',
    alt: 'Portrait of a man with a full beard in a light grey blazer and pale blue shirt, with a serious expression',
  },
  {
    src: '/professional-gallery/executive-headshot-confident-expression-toronto.jpg',
    alt: 'Toronto executive headshot of a young man with short hair and bold black-framed glasses, wearing a colourful striped shirt and a delicate necklace, with a confident smile against a warm grey background',
  },
  {
    src: '/professional-gallery/vocalist-headshot-clean-background-toronto.jpg',
    alt: 'Toronto vocalist headshot of a woman with locs wearing a leopard print beret, round glasses, pearl earrings, a gold necklace, and a sheer black lace top, with hands clasped and a warm composed expression against a dark teal background',
  },
  {
    src: '/professional-gallery/business-portrait-woman-glasses-professional.jpg',
    alt: 'Professional business portrait of a woman with a short dark bob and tortoiseshell glasses, wearing a dark structured button-front jacket, with a calm and authoritative expression against a soft light grey background',
  },
  {
    src: '/professional-gallery/musician-promotional-headshot-toronto.jpg',
    alt: 'Toronto musician promotional headshot of a woman with short blonde hair and black-framed glasses, wearing a bold red turtleneck sweater, seated with a calm composed expression against a textured grey backdrop',
  },
  {
    src: '/professional-gallery/toronto-business-portrait-modern-studio-light.jpg',
    alt: 'Headshot of a man with dark hair and gold-framed glasses in a bright blue sweater, smiling softly',
  },
  {
    src: '/professional-gallery/corporate-headshot-man-beard-modern-studio.jpg',
    alt: 'Headshot of a man with a full beard and round glasses in a teal blazer and white shirt, smiling softly',
  },
  {
    src: '/professional-gallery/corporate-headshot-clean-backdrop-woman-blazer.jpg',
    alt: 'Corporate headshot of a young woman with long dark hair and a beauty mark, wearing a black top with a delicate gold necklace, looking back over her shoulder with a calm and striking expression against a dark teal studio background',
  },
  {
    src: '/professional-gallery/business-headshot-approachable-smile-natural.jpg',
    alt: 'Business headshot of a woman with short dark curly hair and gold earrings, wearing a colourful geometric-print top, beaming with a wide natural smile against a dark studio background',
  },
  {
    src: '/professional-gallery/professional-portrait-toronto-clean-modern-light.jpg',
    alt: 'Toronto professional portrait of a man with a short beard wearing a pink button-up shirt, laughing openly with a hand raised in a warm and approachable expression against a clean white background',
  },
  {
    src: '/professional-gallery/corporate-headshot-woman-white-blouse-clean.jpg',
    alt: 'Corporate headshot of a young woman with long wavy brunette hair wearing a cream ribbed turtleneck sweater, hands clasped and a gold watch visible, with a warm soft smile against a neutral grey studio background',
  },
  {
    src: '/professional-gallery/toronto-executive-headshot-navy-suit-confident.jpg',
    alt: 'Toronto executive headshot of a man with short red hair wearing a navy blazer over a light blue plaid shirt, with a confident and approachable expression against a soft grey studio background',
  },
  {
    src: '/professional-gallery/executive-portrait-woman-silver-hair-studio.jpg',
    alt: 'Executive studio portrait of a woman with long curly dark hair with highlights, wearing a black blazer over a light blue shirt, with a polished and composed expression against a deep dark background',
  },
  {
    src: '/professional-gallery/professional-headshot-woman-natural-smile-toronto.jpg',
    alt: 'Toronto professional headshot of a woman with straight blonde hair wearing a dark green tank top, beaming with a wide natural smile against a soft sage green background',
  },
  {
    src: '/professional-gallery/toronto-business-headshot-relaxed-natural-tones.jpg',
    alt: 'Toronto business headshot of a woman with curly dark hair and highlights wearing a black blazer and silver necklace, smiling warmly and confidently against a clean white background',
  },
  {
    src: '/professional-gallery/corporate-headshot-man-dark-background-toronto.jpg',
    alt: 'Portrait of a woman with long dark hair in a black ribbed top, looking over her shoulder against a dark green background',
  },
  {
    src: '/professional-gallery/executive-headshot-crossed-arms-dark-background.jpg',
    alt: 'Executive headshot of a woman with long dark wavy hair and tortoiseshell glasses wearing a grey pinstripe blazer, resting her chin on her hand with a thoughtful and composed expression against a deep red background',
  },
  {
    src: '/professional-gallery/toronto-corporate-headshot-light-backdrop-woman.jpg',
    alt: 'Toronto corporate headshot of a woman with long dark wavy hair wearing a white wrap blouse and navy trousers, seated and smiling broadly against a muted olive green background',
  },
  {
    src: '/professional-gallery/business-headshot-woman-warm-smile-studio-light.jpg',
    alt: 'Headshot of a woman with short auburn curls in a red blazer, smiling warmly against a blue-grey background',
  },
  {
    src: '/professional-gallery/lawyer-corporate-headshot-confident.jpg',
    alt: 'Headshot of a bearded man with blue glasses in a navy blazer and sweater, smiling against a tan background',
  },
  {
    src: '/professional-gallery/toronto-business-portrait-modern-studio.jpg',
    alt: 'Headshot of a man with dark hair and a moustache in a dark green shirt, looking off to one side with a soft smile',
  },
  {
    src: '/professional-gallery/linkedin-profile-headshot-man-charcoal-backdrop.jpg',
    alt: 'Toronto portrait of a man with glasses and a beard in an olive shirt, seated and smiling against a light grey background',
  },
  {
    src: '/professional-gallery/professional-portrait-woman-leadership-confident.jpg',
    alt: 'Headshot of a woman with a short auburn bob in a burgundy ruffled blouse against a light grey background',
  },
  {
    src: '/professional-gallery/linkedin-headshot-woman-confident-expression.jpg',
    alt: 'Headshot of a woman with closely cropped hair and hoop earrings in a white shirt, with a soft smile',
  },
  {
    src: '/professional-gallery/professional-headshot-man-glasses-dark-backdrop.jpg',
    alt: 'Headshot of a man with glasses and a short beard in a brown sweater, smiling against a soft teal background',
  },
  {
    src: '/professional-gallery/toronto-business-headshot-approachable-confident.jpg',
    alt: 'Headshot of a man with short dark hair in a deep purple shirt, smiling softly against a dark green background',
  },
  {
    src: '/professional-gallery/toronto-executive-headshot-signature-professional.jpg',
    alt: 'Portrait of a man with short grey hair and a beard in a green hoodie and graphic T-shirt, seated and smiling',
  },
  {
    src: '/professional-gallery/business-headshot-man-black-shirt-studio.jpg',
    alt: 'Headshot of a woman with long dark hair in a green T-shirt, smiling against a light grey background',
  },
  {
    src: '/professional-gallery/professional-headshot-man-white-shirt-clean-crop.jpg',
    alt: 'Portrait of a man with glasses in a light blue shirt, seated and smiling against a grey background',
  },
  {
    src: '/landing-images/corporate-headshot-team-lead-confident-toronto-business.jpg',
    alt: 'Portrait of a woman with long dark hair in a camel blazer and white shirt against a rust background',
  },
  {
    src: '/professional-gallery/linkedin-portrait-man-friendly-expression-toronto.jpg',
    alt: 'Headshot of a man with short dark hair and stubble in a dark T-shirt, with a relaxed half-smile',
  },
  {
    src: '/professional-gallery/corporate-headshot-woman-layered-blazer-warm.jpg',
    alt: 'Headshot of a woman with long dark curls in a beige blazer and white top, smiling against a light grey background',
  },
  {
    src: '/professional-gallery/linkedin-headshot-woman-cream-blouse-soft-light.jpg',
    alt: 'Portrait of a woman with long straight light brown hair in a brown sweater, smiling softly in window light',
  },
  {
    src: '/professional-gallery/corporate-headshot-woman-black-white-tones.jpg',
    alt: 'Black and white portrait of a woman with long blonde hair in a striped sweater, seated and smiling',
  },
  {
    src: '/professional-gallery/toronto-corporate-portrait-natural-light-warm.jpg',
    alt: 'Toronto corporate portrait of a woman with dark hair pulled back wearing a navy blazer over a white top, with a composed and polished expression against a soft white background',
  },
  {
    src: '/professional-gallery/toronto-professional-headshot-warm-tones-studio.jpg',
    alt: 'Toronto headshot of a man with short dark hair and a beard in a blue suit and floral tie, smiling broadly',
  },
  {
    src: '/professional-gallery/linkedin-headshot-professional-toronto.jpg',
    alt: 'Toronto LinkedIn headshot of a woman with short wavy blonde hair and blue eyes, wearing a dark navy blouse with pearl earrings, smiling warmly with arms crossed against a warm dusty rose background',
  },
  {
    src: '/professional-gallery/business-headshot-approachable-smile.jpg',
    alt: 'Business headshot of a woman with blonde hair pulled back wearing a black turtleneck, with red lips and blue eyes, smiling confidently against a dark moody background with warm amber tones',
  },
  {
    src: '/actor-gallery/toronto-linkedin-headshot-woman-professional-studio.jpg',
    alt: 'Portrait of a man with dark curly hair and a beard in a denim jacket, looking over his shoulder',
  },
  {
    src: '/actor-gallery/corporate-headshot-man-modern-backdrop-polished.jpg',
    alt: 'Portrait of a woman with wavy brown hair in a cream blazer and jeans, seated and laughing',
  },
  {
    src: '/actor-gallery/professional-headshot-woman-confident-natural-toronto.jpg',
    alt: 'Portrait of a woman with a sleek bob and blonde front streaks in a yellow plaid blazer, smiling with hands clasped',
  },
  {
    src: '/actor-gallery/executive-portrait-man-clean-studio-approachable.jpg',
    alt: 'Portrait of a woman with long blonde hair in an olive-brown jacket, laughing against a rust background',
  },
]

export default function ProfessionalGallery() {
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

  if (images.length === 0) return null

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
