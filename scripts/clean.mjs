import { rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
for (const name of ['.astro', 'dist']) {
  rmSync(path.join(root, name), { recursive: true, force: true })
}
console.log('Removed .astro and dist.')
