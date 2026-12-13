import type { ReactNode } from 'react'
import { Section } from '../Section'
import styles from './LayoutSection.module.css'

const justify = ['start', 'center', 'end', 'between', 'around', 'evenly']
const items = ['start', 'center', 'end', 'stretch', 'baseline']

function Box({ className = '', children }: { className?: string; children: ReactNode }) {
  return <span className={`${styles.box} ${className}`}>{children}</span>
}

const boxes = (count: number) =>
  Array.from({ length: count }, (_, index) => <Box key={index}>{index + 1}</Box>)

function Example({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div>
      <code>{name}</code>
      {children}
    </div>
  )
}

export function LayoutSection() {
  const rows: [string, string[], ReactNode][] = [
    [
      'Direction',
      ['l-row', 'l-col'],
      <div className="l-grid l-cols-2 s-gap-md">
        {['l-row', 'l-col'].map((name) => (
          <Example key={name} name={name}>
            <div className={`l-flex ${name} s-gap-xs ${styles.frame}`}>{boxes(3)}</div>
          </Example>
        ))}
      </div>,
    ],
    [
      'Wrapping',
      ['l-wrap', 'l-nowrap'],
      <div className="l-grid l-cols-2 s-gap-md">
        {['l-wrap', 'l-nowrap'].map((name) => (
          <Example key={name} name={name}>
            <div className={`l-flex ${name} s-gap-xs ${styles.frame} ${styles.wide}`}>
              {boxes(6)}
            </div>
          </Example>
        ))}
      </div>,
    ],
    [
      'Inline',
      ['l-inline-flex'],
      <>
        Text before <span className="l-inline-flex s-gap-xs">{boxes(2)}</span> text after.
      </>,
    ],
    [
      'Flex item',
      ['l-flex-*'],
      <div className={`l-flex s-gap-xs ${styles.frame}`}>
        <Box className="l-flex-none">none</Box>
        <Box className="l-flex-auto">auto</Box>
        <Box className="l-flex-1">1</Box>
      </div>,
    ],
    [
      'Main axis',
      ['l-justify-*'],
      <div className="l-grid l-cols-3 s-gap-md">
        {justify.map((value) => (
          <Example key={value} name={value}>
            <div className={`l-flex l-justify-${value} ${styles.frame}`}>{boxes(3)}</div>
          </Example>
        ))}
      </div>,
    ],
    [
      'Cross axis',
      ['l-items-*'],
      <div className="l-grid l-cols-5 s-gap-sm">
        {items.map((value) => (
          <Example key={value} name={value}>
            <div className={`l-flex l-items-${value} s-gap-xs ${styles.frame} ${styles.tall}`}>
              <Box>a</Box>
              <Box className="t-xl">b</Box>
            </div>
          </Example>
        ))}
      </div>,
    ],
    [
      'Grid',
      ['l-grid', 'l-cols-*', 'l-span-*'],
      <div className={`l-grid l-cols-12 s-gap-xs ${styles.frame}`}>
        <Box className="l-span-12">span 12</Box>
        <Box className="l-span-8">span 8</Box>
        <Box className="l-span-4">span 4</Box>
        {boxes(12)}
      </div>,
    ],
  ]

  return (
    <Section title="Layout">
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Classes</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, names, example]) => (
            <tr key={label}>
              <td>
                {label}
                {names.map((name) => (
                  <code key={name} className={styles.name}>
                    {name}
                  </code>
                ))}
              </td>
              <td>
                <div className={styles.example}>{example}</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.note}>
        Add <code>l-flex</code> or <code>l-inline-flex</code> for flex classes. Space items with{' '}
        <code>s-gap-*</code>. Columns and spans go from 1 to 12.
      </p>
    </Section>
  )
}
