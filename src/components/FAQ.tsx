import styles from './FAQ.module.css'

type FAQItem = { q: string; a: string | React.ReactNode }

interface FAQProps {
  items: FAQItem[]
}

export default function FAQ({ items }: FAQProps) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>FAQ<span className={styles.dot}>.</span></h2>

      <div className={styles.list}>
        {items.map(({ q, a }, i) => (
          // The shared name lets the browser close one question when another opens
          <details key={i} name="faq" className={styles.item}>
            <summary className={styles.question}>
              <span>{q}</span>
              <span className={styles.icon} aria-hidden="true" />
            </summary>
            <div className={styles.answer}>
              {typeof a === 'string' ? <p>{a}</p> : a}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
