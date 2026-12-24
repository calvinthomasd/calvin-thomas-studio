'use client'

import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import Photo from './Photo'
import { phonePhotos as photos } from './heroPhotos'
import { HERO_PHONE_SIZES } from './heroSizes'
import styles from './HeroV2.module.css'

const STEP = 1100 // ms each photo gets; the fade between them is in the CSS
const AHEAD = 3 // photos kept ready beyond the one showing

// The dissolve on phones and tablets. The first photo is in the page from the start. The rest
// are fetched one at a time after it, a few ahead of the one showing. A photo is only shown
// once it is fully loaded and decoded; until then the current one stays.
export default function HeroPhonePhotos() {
  const root = useRef<HTMLDivElement>(null)
  const ready = useRef(new Set<number>())
  const [step, setStep] = useState(0) // photo changes so far
  const [loaded, setLoaded] = useState(1) // photos in the page

  const active = step % photos.length
  const previous = step ? (step - 1) % photos.length : -1

  // Wait for the newest photo, then add the one after it.
  useEffect(() => {
    let stopped = false
    let timer = 0
    const newest = loaded - 1
    const img = root.current?.children[newest]?.querySelector('img')

    const addNext = () => {
      if (stopped || loaded >= photos.length || loaded > step + AHEAD) return
      if (isPlaying(root.current)) setLoaded(loaded + 1)
      else timer = window.setTimeout(addNext, 200)
    }
    const check = () => {
      if (stopped || !img) return
      if (!img.complete || !img.naturalWidth) {
        timer = window.setTimeout(check, 50)
        return
      }
      img.decode().then(
        () => {
          ready.current.add(newest)
          addNext()
        },
        () => {
          if (!stopped) timer = window.setTimeout(check, 500)
        },
      )
    }
    if (ready.current.has(newest)) addNext()
    else check()

    return () => {
      stopped = true
      window.clearTimeout(timer)
    }
  }, [loaded, step])

  // Change photo when its time is up, or as soon after that as the next one is ready.
  useEffect(() => {
    const next = (step + 1) % photos.length
    let timer = 0
    const change = () => {
      if (ready.current.has(active) && ready.current.has(next) && isPlaying(root.current)) setStep(step + 1)
      else timer = window.setTimeout(change, 50)
    }
    timer = window.setTimeout(change, STEP)
    return () => window.clearTimeout(timer)
  }, [step, active])

  return (
    <div ref={root} className={styles.phonePhotos}>
      {photos.slice(0, loaded).map(({ src, alt, tint, fade, y, wideY, crop = 0, lift }, i) => (
        <div
          key={src}
          className={`${styles.slide} ${i === active ? styles.slideActive : ''} ${i === previous ? styles.slidePrevious : ''} ${lift ? styles.slideLifted : ''}`}
          style={
            {
              '--tint': tint,
              '--fade': fade,
              '--y': `${y}%`,
              '--wide-y': `${wideY}%`,
              '--crop': `${crop}%`,
              ...(lift && { '--trim': lift.trim, '--chin': lift.chin, '--backdrop': lift.backdrop }),
            } as CSSProperties
          }
        >
          <div className={styles.slideFrame}>
            <Photo
              src={src}
              alt={alt}
              fill
              sizes={HERO_PHONE_SIZES}
              loading={i ? 'eager' : 'lazy'}
              fetchPriority={i ? 'auto' : 'high'}
              className={styles.slidePhoto}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

// Not on desktop, with reduced motion, in a hidden tab, or once scrolled past.
function isPlaying(el: HTMLElement | null) {
  return (
    !!el &&
    !document.hidden &&
    !window.matchMedia('(min-width: 900.02px), (prefers-reduced-motion: reduce)').matches &&
    el.getBoundingClientRect().bottom > 0
  )
}
