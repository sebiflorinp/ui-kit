import { Section } from '../Section'
import styles from './ColorsSection.module.css'

const hues = [
  ...['gray', 'red', 'pink', 'grape', 'violet', 'indigo', 'blue'],
  ...['cyan', 'teal', 'green', 'lime', 'yellow', 'orange'],
]

const rows = [
  ['white', 'black'],
  ...hues.map((hue) => Array.from({ length: 10 }, (_, shade) => `${hue}-${shade}`)),
]

export function ColorsSection() {
  return (
    <Section title="Colors">
      <p className={styles.usage}>
        <code className="c-blue-6">c-blue-6</code>
        <code className="c-bg-blue-1">c-bg-blue-1</code>
        <code className={`${styles.bordered} c-border-blue-6`}>c-border-blue-6</code>
      </p>
      <div className={styles.scroller}>
        <div className={styles.grid}>
          {rows.map((row) => (
            <div key={row[0]} className={styles.row}>
              {row.map((color) => (
                <div key={color}>
                  <div className={`${styles.swatch} c-bg-${color}`} />
                  <code className={styles.label}>{color}</code>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
