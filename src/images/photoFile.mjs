// Where a ready-made copy of a photo lives. Used by the site and by scripts/photos.mjs.
/**
 * @param {string} src the original's address, e.g. /landing-images/name.jpg
 * @param {string} version changes whenever the photo or the settings change
 * @param {number} width in pixels
 */
export function photoFile(src, version, width) {
  const name = src.replace(/\.\w+$/, '').replace(/[^\w/.-]/g, '-')
  return `/photos${name}.${version}-${width}.webp`
}
