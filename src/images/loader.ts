import photos from './photos.json'
import { photoFile } from './photoFile.mjs'

// Points the Next.js image component at the ready-made copies in public/photos, so no
// image service is needed. Run `npm run photos` after adding or replacing a photo.
const versions = photos as unknown as Record<string, [version: string, fullWidth: number]>

export default function photoLoader({ src, width }: { src: string; width: number }) {
  if (src.endsWith('.svg')) return src
  const photo = versions[src]
  if (!photo) throw new Error(`No ready-made copies of ${src}. Run: npm run photos`)
  // Photos are never enlarged, so the biggest copy is the photo's own width.
  return photoFile(src, photo[0], Math.min(width, photo[1]))
}
