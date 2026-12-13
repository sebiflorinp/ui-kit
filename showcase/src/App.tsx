import { version } from 'ui-kit'
import styles from './App.module.css'
import { Section } from './Section'
import { ResetSection } from './sections/ResetSection'
import { TypographySection } from './sections/TypographySection'
import { ColorsSection } from './sections/ColorsSection'
import { SpacingSection } from './sections/SpacingSection'
import { LayoutSection } from './sections/LayoutSection'
import { BordersSection } from './sections/BordersSection'

export function App() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>ui-kit {version}</h1>
      {/* One Section per kit item. */}
      <Section title="Package">
        <code>version</code>: {version}
      </Section>
      <ResetSection />
      <TypographySection />
      <ColorsSection />
      <SpacingSection />
      <LayoutSection />
      <BordersSection />
    </main>
  )
}
