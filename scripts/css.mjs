import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

export function rule(selector, declarations) {
  const body = Object.entries(declarations).map(([property, value]) => `  ${property}: ${value};\n`)
  return `${selector} {\n${body.join('')}}\n`
}

export function writeCss(file, blocks) {
  writeFileSync(join(import.meta.dirname, '../src/styles', file), blocks.join('\n'))
}
