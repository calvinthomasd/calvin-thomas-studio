// Makes every size of every photo the site uses, as WebP files in public/photos.
//
//   npm run photos          make what's missing and remove what's no longer used
//   npm run photos:check    only check; fails if anything is missing (runs before every build)
//
// The originals in public/ are never changed. Each copy has a short code in its name that
// comes from the photo itself, so replacing a photo gives it new addresses and browsers can
// safely keep the old ones for a year.
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { photoFile } from '../src/images/photoFile.mjs'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')
const listFile = path.join(root, 'src/images/photos.json')
const checkOnly = process.argv.includes('--check')

const settings = JSON.parse(await readFile(path.join(root, 'src/images/sizes.json'), 'utf8'))
const allWidths = [...settings.imageSizes, ...settings.deviceSizes].sort((a, b) => a - b)
const largest = allWidths[allWidths.length - 1]

const filesIn = async (dir) =>
  existsSync(dir)
    ? (await readdir(dir, { recursive: true, withFileTypes: true }))
        .filter((f) => f.isFile())
        .map((f) => path.join(f.parentPath, f.name))
    : []

/** Every photo address written in the code, except the social sharing image. */
async function photosInCode() {
  const found = new Map()
  for (const file of [...(await filesIn(path.join(root, 'src'))), ...(await filesIn(path.join(root, 'app')))]) {
    if (!/\.(tsx?|jsx?|mdx)$/.test(file)) continue
    const code = await readFile(file, 'utf8')
    for (const [, , src] of code.matchAll(/(["'`])(\/[^"'`\n]+\.(?:jpe?g|png|webp|avif))\1/gi)) {
      if (src !== '/og-image.jpg') found.set(src, path.relative(root, file))
    }
  }
  return new Map([...found].sort(([a], [b]) => (a < b ? -1 : 1)))
}

const versionOf = (bytes) =>
  createHash('sha256').update(bytes).update(JSON.stringify(settings)).digest('hex').slice(0, 8)

const widthsFor = (fullWidth) => [...allWidths.filter((w) => w < fullWidth), fullWidth]

const isReady = async (file) => existsSync(file) && (await stat(file)).size > 0

const problems = []
const used = await photosInCode()
const list = existsSync(listFile) ? JSON.parse(await readFile(listFile, 'utf8')) : {}

if (checkOnly) {
  for (const [src, usedIn] of used) {
    const original = path.join(publicDir, src)
    if (!existsSync(original)) problems.push(`${src} doesn't exist (used in ${usedIn})`)
    else if (!list[src]) problems.push(`${src} is new and has no copies yet`)
    else if (list[src][0] !== versionOf(await readFile(original))) problems.push(`${src} or the settings changed, so its copies are out of date`)
    else {
      for (const width of widthsFor(list[src][1])) {
        const copy = photoFile(src, list[src][0], width)
        if (!(await isReady(path.join(publicDir, copy)))) problems.push(`${copy} is missing`)
      }
    }
  }
  if (problems.length) fail(problems, 'Run "npm run photos", then build again.')
  console.log(`Photos: all sizes of ${used.size} photos are ready.`)
} else {
  // sharp comes with Next.js. It's only needed here, not to build or run the site.
  const { default: sharp } = await import('sharp')
  const newList = {}
  const wanted = new Set()
  let made = 0

  const makeCopies = async ([src, usedIn]) => {
    const original = path.join(publicDir, src)
    if (!existsSync(original)) return problems.push(`${src} doesn't exist (used in ${usedIn})`)
    const bytes = await readFile(original)
    const version = versionOf(bytes)
    const { autoOrient } = await sharp(bytes).metadata()
    const fullWidth = Math.min(autoOrient.width, largest)
    newList[src] = [version, fullWidth]

    for (const width of widthsFor(fullWidth)) {
      const file = path.join(publicDir, photoFile(src, version, width))
      wanted.add(file)
      if (await isReady(file)) continue
      await mkdir(path.dirname(file), { recursive: true })
      const copy = await sharp(bytes)
        .autoOrient()
        .resize(width)
        .webp({ quality: settings.quality, smartSubsample: true, effort: 6 })
        .toBuffer()
      await writeFile(`${file}.tmp`, copy)
      await rename(`${file}.tmp`, file)
      made++
    }
  }

  const queue = [...used]
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (queue.length) await makeCopies(queue.shift())
    }),
  )
  if (problems.length) fail(problems, 'Add the photo, or fix its address in the code.')

  const lines = [...used.keys()].map((src) => `  ${JSON.stringify(src)}: ${JSON.stringify(newList[src])}`)
  await writeFile(listFile, `{\n${lines.join(',\n')}\n}\n`)

  // Only ever removes files this script made.
  let removed = 0
  for (const file of await filesIn(path.join(publicDir, 'photos'))) {
    if (wanted.has(file) || !/\.[0-9a-f]{8}-\d+\.webp(\.tmp)?$/.test(file)) continue
    await rm(file)
    removed++
  }
  console.log(`Photos: ${used.size} photos, ${wanted.size} copies (${made} made, ${removed} old ones removed).`)
}

function fail(messages, fix) {
  console.error(`\nPhotos: ${messages.length} problem(s)\n${messages.map((m) => `  - ${m}`).join('\n')}\n\n${fix}\n`)
  process.exit(1)
}
