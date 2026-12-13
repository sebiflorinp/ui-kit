import { Section } from '../Section'
import styles from './TypographySection.module.css'

const samples = [
  ['t-sans', 'Inter'],
  ['t-mono', 'system monospace'],
  ['t-xs', '12px'],
  ['t-sm', '14px'],
  ['t-md', '16px'],
  ['t-lg', '20px'],
  ['t-xl', '24px'],
  ['t-2xl', '32px'],
  ['t-regular', '400'],
  ['t-medium', '500'],
  ['t-semibold', '600'],
  ['t-bold', '700'],
]

export function TypographySection() {
  return (
    <Section title="Typography">
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Class</th>
            <th>Default</th>
            <th>Sample</th>
          </tr>
        </thead>
        <tbody>
          {samples.map(([name, value]) => (
            <tr key={name}>
              <td>
                <code>{name}</code>
              </td>
              <td>{value}</td>
              <td className={name === 't-mono' ? name : `t-sans ${name}`}>
                The quick brown fox jumps over 0123456789
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}
