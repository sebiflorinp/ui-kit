import { Section } from '../Section'
import styles from './SpacingSection.module.css'

const steps = ['0', 'xs', 'sm', 'md', 'lg', 'xl', '2xl']
const sides = ['', 'x', 'y', 't', 'r', 'b', 'l']
const prefixes = [...['p', 'm'].flatMap((kind) => sides.map((side) => kind + side)), 'gap']

export function SpacingSection() {
  return (
    <Section title="Spacing">
      <p>
        Each step, shown as padding (<code>s-p-*</code>) around a box and as the gap (
        <code>s-gap-*</code>) between two boxes.
      </p>
      {steps.map((step) => (
        <div key={step} className={styles.row}>
          <code className={styles.step}>{step}</code>
          <div className={`${styles.outline} s-p-${step}`}>
            <div className={styles.box} />
          </div>
          <div className={`${styles.pair} s-gap-${step}`}>
            <div className={styles.box} />
            <div className={styles.box} />
          </div>
        </div>
      ))}
      <h3 className={styles.heading}>Class names</h3>
      {prefixes.map((prefix) => (
        <p key={prefix} className={styles.names}>
          <code>{steps.map((step) => `s-${prefix}-${step}`).join(' ')}</code>
        </p>
      ))}
    </Section>
  )
}
