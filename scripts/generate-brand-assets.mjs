// Generate Zyper's brand assets: avatar, favicons, and the social share card.
// Usage: npm run generate:assets
// Replace the generated files with your own images, or edit the SVGs below and regenerate.
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import sharp from 'sharp'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const out = (...parts) => path.join(root, ...parts)

const avatarSvg = ({ withRounded = false } = {}) => `
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 640 640">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0B1220"/>
      <stop offset="0.55" stop-color="#0E4A5C"/>
      <stop offset="1" stop-color="#0891B2"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.2" cy="0.12" r="0.9">
      <stop offset="0" stop-color="#67E8F9" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#67E8F9" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="dot" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FDE68A"/>
      <stop offset="1" stop-color="#F59E0B"/>
    </linearGradient>
  </defs>
  <rect width="640" height="640" rx="${withRounded ? 132 : 0}" fill="url(#bg)"/>
  <circle cx="110" cy="90" r="330" fill="url(#glow)"/>
  <g fill="none" stroke="#67E8F9" stroke-opacity=".14">
    <circle cx="320" cy="320" r="214" stroke-width="2"/>
    <circle cx="320" cy="320" r="278" stroke-width="2"/>
  </g>
  <text x="268" y="466" text-anchor="middle" font-family="'Segoe UI','Helvetica Neue',Arial,sans-serif" font-weight="800" font-size="438" fill="#F8FAFC">Z</text>
  <circle cx="454" cy="424" r="32" fill="url(#dot)"/>
</svg>`

const socialCardSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#07101D"/>
      <stop offset="0.62" stop-color="#0B2B3A"/>
      <stop offset="1" stop-color="#0B6478"/>
    </linearGradient>
    <radialGradient id="glowA" cx="0.85" cy="0.2" r="0.6">
      <stop offset="0" stop-color="#22D3EE" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#22D3EE" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowB" cx="0.1" cy="1" r="0.6">
      <stop offset="0" stop-color="#0EA5E9" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#0EA5E9" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="dot" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FDE68A"/>
      <stop offset="1" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="badge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0B1220"/>
      <stop offset="1" stop-color="#0E7490"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glowA)"/>
  <rect width="1200" height="630" fill="url(#glowB)"/>

  <!-- Decorative rings on the right -->
  <g fill="none" stroke="#A5F3FC" stroke-opacity=".13">
    <circle cx="1000" cy="315" r="298" stroke-width="1.5"/>
    <circle cx="1000" cy="315" r="232" stroke-width="1.5"/>
    <circle cx="1000" cy="315" r="166" stroke-width="1.5"/>
  </g>

  <!-- Zyper monogram badge on the right -->
  <g transform="translate(860 130)">
    <rect x="6" y="8" width="290" height="350" rx="60" fill="#020617" opacity=".45"/>
    <rect width="290" height="350" rx="60" fill="url(#badge)" stroke="#67E8F9" stroke-opacity=".35" stroke-width="1.5"/>
    <text x="118" y="268" text-anchor="middle" font-family="'Segoe UI','Helvetica Neue',Arial,sans-serif" font-weight="800" font-size="240" fill="#F8FAFC">Z</text>
    <circle cx="230" cy="238" r="22" fill="url(#dot)"/>
  </g>

  <!-- Text on the left -->
  <text x="92" y="138" font-family="'Segoe UI','Helvetica Neue',Arial,sans-serif" font-weight="600" font-size="25" letter-spacing="6" fill="#67E8F9">PERSONAL SITE · BLOG</text>
  <text x="84" y="304" font-family="'Segoe UI','Helvetica Neue',Arial,sans-serif" font-weight="800" font-size="156" letter-spacing="-2" fill="#F8FAFC">Zyper</text>
  <text x="92" y="392" font-family="'Segoe UI','Helvetica Neue',Arial,sans-serif" font-weight="400" font-size="38" fill="#CBD5E1">Learning, building, and writing.</text>
  <rect x="92" y="470" width="44" height="4" rx="2" fill="#22D3EE"/>
  <text x="154" y="480" font-family="'Cascadia Code','Consolas',monospace" font-size="25" letter-spacing="3" fill="#94A3B8">ASTRO · MARKDOWN · OPEN SOURCE</text>
</svg>`

/** Pack multiple PNG images into a PNG-compressed ICO file. */
function makeIco(pngEntries) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(pngEntries.length, 4)
  const dir = Buffer.alloc(16 * pngEntries.length)
  let offset = header.length + dir.length
  pngEntries.forEach(({ size, data }, i) => {
    const b = i * 16
    dir.writeUInt8(size >= 256 ? 0 : size, b)
    dir.writeUInt8(size >= 256 ? 0 : size, b + 1)
    dir.writeUInt8(0, b + 2)
    dir.writeUInt8(0, b + 3)
    dir.writeUInt16LE(1, b + 4)
    dir.writeUInt16LE(32, b + 6)
    dir.writeUInt32LE(data.length, b + 8)
    dir.writeUInt32LE(offset, b + 12)
    offset += data.length
  })
  return Buffer.concat([header, dir, ...pngEntries.map((e) => e.data)])
}

await mkdir(out('public/favicon'), { recursive: true })
await mkdir(out('public/images'), { recursive: true })
await mkdir(out('src/assets'), { recursive: true })

const avatar = Buffer.from(avatarSvg({ withRounded: true }))
await sharp(avatar).resize(640, 640).png({ compressionLevel: 9 }).toFile(out('src/assets/avatar.png'))
await sharp(avatar).resize(180, 180).png().toFile(out('public/favicon/apple-touch-icon.png'))
await sharp(avatar).resize(192, 192).png().toFile(out('public/favicon/android-chrome-192x192.png'))
await sharp(avatar).resize(512, 512).png().toFile(out('public/favicon/android-chrome-512x512.png'))
await sharp(avatar).resize(32, 32).png().toFile(out('public/favicon/favicon-32x32.png'))
await sharp(avatar).resize(16, 16).png().toFile(out('public/favicon/favicon-16x16.png'))

const icoEntries = []
for (const size of [16, 32, 48]) {
  icoEntries.push({ size, data: await sharp(avatar).resize(size, size).png().toBuffer() })
}
await writeFile(out('public/favicon/favicon.ico'), makeIco(icoEntries))
await writeFile(out('public/favicon/favicon.svg'), avatarSvg({ withRounded: true }).trim())

await sharp(Buffer.from(socialCardSvg)).png({ compressionLevel: 9 }).toFile(out('public/images/social-card.png'))

console.log('Generated avatar, favicons and social card.')
