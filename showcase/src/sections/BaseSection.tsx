import { Section } from '../Section'
import styles from './BaseSection.module.css'

// Wider than the page, to show that an image shrinks to its container.
const wideImage =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="48">' +
      '<rect width="100%" height="100%" fill="#dee2e6"/></svg>',
  )

// Elements carry no classes, so they show what the reset alone does.
export function BaseSection() {
  return (
    <Section title="Base">
      <div className={styles.stack}>
        <h3>Heading 3</h3>
        <h4>Heading 4</h4>
        <p>
          Body text in the kit&apos;s sans font, with a line height of 1.5 and no default margins.
        </p>
        <div className={styles.controls}>
          <button type="button">Button</button>
          <input aria-label="Text input" placeholder="Input" />
          <select aria-label="Select">
            <option>Select</option>
          </select>
          <textarea aria-label="Textarea" placeholder="Textarea" rows={1} />
        </div>
        <figure>
          <img src={wideImage} width={2000} height={48} alt="Gray bar" />
          <figcaption>A 2000px wide image in a figure.</figcaption>
        </figure>
      </div>
    </Section>
  )
}
