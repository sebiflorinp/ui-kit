import { Section } from '../Section'
import styles from './SpacingSection.module.css'

const steps = [
  ['0', '0'],
  ['xs', '4px'],
  ['sm', '8px'],
  ['md', '16px'],
  ['lg', '24px'],
  ['xl', '32px'],
  ['2xl', '48px'],
]

const sides = [
  ['All sides', 's-p-*', 's-m-*'],
  ['Left and right', 's-px-*', 's-mx-*'],
  ['Top and bottom', 's-py-*', 's-my-*'],
  ['Top', 's-pt-*', 's-mt-*'],
  ['Right', 's-pr-*', 's-mr-*'],
  ['Bottom', 's-pb-*', 's-mb-*'],
  ['Left', 's-pl-*', 's-ml-*'],
]

export function SpacingSection() {
  return (
    <Section title="Spacing">
      <div className={styles.tables}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Step</th>
              <th>Size</th>
              <th>Preview</th>
            </tr>
          </thead>
          <tbody>
            {steps.map(([step, size]) => (
              <tr key={step}>
                <td>
                  <code>{step}</code>
                </td>
                <td>{size}</td>
                <td>
                  <div
                    className={styles.bar}
                    style={{ width: step === '0' ? 0 : `var(--space-${step})` }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Applies to</th>
              <th>Padding</th>
              <th>Margin</th>
            </tr>
          </thead>
          <tbody>
            {sides.map(([label, padding, margin]) => (
              <tr key={label}>
                <td>{label}</td>
                <td>
                  <code>{padding}</code>
                </td>
                <td>
                  <code>{margin}</code>
                </td>
              </tr>
            ))}
            <tr>
              <td>Gap</td>
              <td colSpan={2}>
                <code>s-gap-*</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.note}>
        Replace <code>*</code> with a step, for example <code>s-px-md</code>.
      </p>
    </Section>
  )
}
