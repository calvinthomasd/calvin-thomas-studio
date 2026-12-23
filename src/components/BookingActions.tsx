import Link from 'next/link'
import button from './BookingCTA.module.css'
import styles from './BookingActions.module.css'

const BOOKING_URL = 'https://calvin-thomas-studio-ltd.square.site'

interface BookingActionsProps {
  placement?: 'packages' | 'gallery' | 'about'
  pricingHref?: string
}

export default function BookingActions({ placement, pricingHref }: BookingActionsProps) {
  return (
    <div className={placement ? `${styles.actions} ${styles[placement]}` : styles.actions}>
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book a session (opens in a new tab)"
        className={`${button.cta} ${styles.tapTarget}`}
      >
        Book a session <span className={button.ctaArrow} aria-hidden="true">↗</span>
      </a>
      {pricingHref && (
        <Link href={pricingHref} className={`${styles.quiet} ${styles.tapTarget}`}>
          See pricing
        </Link>
      )}
    </div>
  )
}
