import { Section } from '../Section'
import styles from './BordersSection.module.css'

const widths = [
  ['0', '0'],
  ['1', '1px'],
  ['2', '2px'],
  ['4', '4px'],
]

const sides = [
  ['b', 'All sides'],
  ['bt', 'Top'],
  ['br', 'Right'],
  ['bb', 'Bottom'],
  ['bl', 'Left'],
]

const rows = [
  {
    label: 'Style',
    samples: ['b-solid', 'b-dashed', 'b-dotted'].map((name) => [name, `b-2 ${name}`]),
  },
  {
    label: 'Radius',
    samples: ['none', 'sm', 'md', 'lg', 'full'].map((size) => [
      `b-rounded-${size}`,
      `b-1 b-rounded-${size}`,
    ]),
  },
  { label: 'Color', samples: [['c-border-blue-6', 'b-2 c-border-blue-6']] },
]

export function BordersSection() {
  return (
    <Section title="Borders">
      <div className={styles.scroller}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Width</th>
              {widths.map(([step, size]) => (
                <th key={step}>{size}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sides.map(([prefix, label]) => (
              <tr key={prefix}>
                <td>{label}</td>
                {widths.map(([step]) => (
                  <td key={step}>
                    <code className={`${styles.sample} ${prefix}-${step}`}>
                      {prefix}-{step}
                    </code>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.map(({ label, samples }) => (
        <div key={label} className={styles.row}>
          <span className={styles.label}>{label}</span>
          {samples.map(([name, classes]) => (
            <code key={name} className={`${styles.sample} ${classes}`}>
              {name}
            </code>
          ))}
        </div>
      ))}
    </Section>
  )
}
