import Image, { type ImageProps } from 'next/image'

// Portrait photos use a higher quality than the default of 75, which softens hair and skin.
// The value must also be listed in images.qualities in next.config.ts.
export const PHOTO_QUALITY = 90

export default function Photo({ alt, ...props }: ImageProps) {
  return <Image {...props} alt={alt} quality={PHOTO_QUALITY} />
}
