// The dissolving photos at the top of the homepage, in order.
// `phone` is set on the ones also used on phones and tablets: their place in the order there,
// a dark tint taken from the photo, how strong the fade behind the text is, and which part to
// keep (0 = top, 100 = bottom) when the photo is taller than its space, upright (y) and
// sideways (wideY). `crop` trims that % off the top of a close-up, to lift the chin. `lift`
// is for a close-up that is too tall even then: the photo is sized to end its chin just above
// the text, and its edges fade into a backdrop in its own colours. Photos without `phone` are
// close-ups where the text would cover the chin.
interface PhoneSettings {
  order: number
  tint: string
  fade: number
  y: number
  wideY: number
  crop?: number
  /** Shares of the photo's height: hair trimmed off the top, and trimmed top to chin. */
  lift?: { trim: number; chin: number; backdrop: string }
}

interface HeroPhoto {
  src: string
  alt: string
  phone?: PhoneSettings
}

export const heroPhotos: HeroPhoto[] = [
  {
    src: '/landing-images/belle-neuspiel-toronto-actor.jpg',
    alt: 'Toronto actor headshot of a woman with long curly strawberry-blonde hair and a white tank top, leaning on the back of a wooden chair with a direct, unguarded gaze against a soft grey studio backdrop',
    phone: { order: 1, tint: '26 19 15', fade: 0.44, y: 0, wideY: 0 },
  },
  {
    src: '/landing-images/charlie-carrick-toronto-headshot.jpg',
    alt: 'Toronto actor headshot of a man with dark curly hair, a full beard and blue eyes in a grey-green collared shirt, looking over his shoulder with an intense gaze against a dark moody backdrop',
    phone: {
      order: 2,
      tint: '12 18 14',
      fade: 0.2,
      y: 0,
      wideY: 0,
      lift: { trim: 0.07, chin: 0.68, backdrop: 'linear-gradient(to right, rgb(40 44 31), rgb(17 29 23) 45%)' },
    },
  },
  {
    src: '/professional-gallery/corporate-headshot-man-beard-modern-studio.jpg',
    alt: 'Headshot of a man with a full beard and round glasses in a teal blazer and white shirt, smiling softly',
    phone: { order: 8, tint: '17 24 30', fade: 0.62, y: 60, wideY: 0 },
  },
  {
    src: '/landing-images/toronto-actress-headshot-studio-portrait.jpg',
    alt: 'Toronto actress studio portrait of a woman with short wavy brown hair and a nose ring in a sheer houndstooth blouse, with a direct self-assured look',
    phone: { order: 9, tint: '24 22 21', fade: 0.59, y: 10, wideY: 0 },
  },
  {
    src: '/actor-gallery/theatrical-headshot-actor-arms-crossed-studio.jpg',
    alt: 'Close-up headshot of a man with short curly hair and a goatee in a grey T-shirt, with an intense gaze',
  },
  {
    src: '/landing-images/business-headshot-woman-studio-portrait.jpg',
    alt: 'Toronto business headshot of a woman with wavy blonde hair in a white ruffled blouse, resting her chin on her hand with a warm smile against a soft grey studio background',
    phone: { order: 3, tint: '32 27 20', fade: 0.63, y: 0, wideY: 0 },
  },
  {
    src: '/landing-images/actor-headshot-dark-background-toronto.jpg',
    alt: 'Toronto actor headshot of a young woman with long dark brown hair in a black V-neck top, gazing directly at the camera against a deep dark teal background',
  },
  {
    src: '/professional-gallery/corporate-headshot-woman-layered-blazer-warm.jpg',
    alt: 'Headshot of a woman with long dark curls in a beige blazer and white top, smiling against a light grey background',
    phone: { order: 10, tint: '30 26 23', fade: 0.56, y: 90, wideY: 5, crop: 4 },
  },
  {
    src: '/landing-images/toronto-film-actor-headshot-cinematic.jpg',
    alt: 'Cinematic Toronto film actor headshot of a man with short sandy hair and blue eyes, with a strong direct gaze against a gradient blue-grey background',
  },
  {
    src: '/landing-images/performing-artist-headshot-toronto-studio.jpg',
    alt: 'Toronto performing artist headshot of a young woman with long dark wavy hair in a terracotta button-up shirt, smiling warmly against a soft grey studio background',
    phone: { order: 7, tint: '32 18 15', fade: 0.54, y: 80, wideY: 7 },
  },
  {
    src: '/landing-images/toronto-artist-portrait-editorial-style-hype.jpg',
    alt: 'Toronto editorial portrait of a young woman with straight black hair in a textured green lace knit sweater and gold ear cuffs, seated against a raw concrete wall',
    phone: { order: 5, tint: '12 14 10', fade: 0.27, y: 0, wideY: 0 },
  },
]

// Shown on phones and tablets only.
const phoneOnlyPhotos: HeroPhoto[] = [
  {
    src: '/actor-gallery/toronto-actor-headshot-studio-natural-warm-tones.jpg',
    alt: 'Portrait of a man in a cream ribbed T-shirt, smiling softly with his cheek resting on his hand',
    phone: { order: 6, tint: '26 23 17', fade: 0.6, y: 30, wideY: 5 },
  },
  {
    src: '/professional-gallery/professional-headshot-man-white-shirt-clean-crop.jpg',
    alt: 'Portrait of a man with glasses in a light blue shirt, seated and smiling against a grey background',
    phone: { order: 4, tint: '20 25 31', fade: 0.6, y: 0, wideY: 2 },
  },
]

export const phonePhotos = [...heroPhotos, ...phoneOnlyPhotos]
  .flatMap(({ src, alt, phone }) => (phone ? [{ src, alt, ...phone }] : []))
  .sort((a, b) => a.order - b.order)
