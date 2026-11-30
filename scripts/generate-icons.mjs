// Builds every icon and the social share image from public/logo.svg.
// Run after changing the logo: `npm run icons`. Outputs are committed, so the site build never needs this.
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const pub = new URL('../public/', import.meta.url);
const logo = await readFile(new URL('logo.svg', pub), 'utf8');

const INK = '#1a1612';
const PAPER = '#f5f0e8';
const RED = '#c0392b';

// Full-bleed square for platforms that apply their own mask (iOS, Android maskable icons).
const fullBleed = logo.replace(/<rect width="64" height="64" rx="14"/, '<rect width="64" height="64"');

const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: Math.ceil((72 * size) / 64) * 2 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

// favicon.ico holding PNG-compressed 16, 32 and 48 px images.
async function ico(sizes) {
  const images = await Promise.all(sizes.map((s) => png(logo, s)));
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((img, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], e);
    header.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], e + 1);
    header.writeUInt8(0, e + 2);
    header.writeUInt8(0, e + 3);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(img.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += img.length;
  });
  return Buffer.concat([header, ...images]);
}

// 1200 x 630 share card for LinkedIn, WhatsApp and X previews. Text uses fonts installed with
// Windows and macOS (Georgia, Courier New); check the result by eye after regenerating.
const mark = logo
  .replace(/^<svg[^>]*>/, '')
  .replace(/<\/svg>\s*$/, '')
  .replace(/<title[^>]*>.*?<\/title>/, '');
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="${PAPER}" stroke-opacity=".05"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="${INK}"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect y="614" width="1200" height="16" fill="${RED}"/>
  <g transform="translate(96 167) scale(4.5)">${mark}</g>
  <g font-family="Courier New, monospace" font-weight="bold" letter-spacing="3">
    <text x="452" y="200" font-size="22" fill="${RED}">CASE FILE ICT-001-SO · ACTIVE</text>
  </g>
  <text x="448" y="290" font-family="Georgia, serif" font-size="78" fill="${PAPER}">Sylvester Otieno</text>
  <text x="452" y="352" font-family="Georgia, serif" font-style="italic" font-size="44" fill="${PAPER}" fill-opacity=".85">Senior ICT Officer</text>
  <g font-family="Courier New, monospace" font-size="22" fill="${PAPER}" fill-opacity=".55" letter-spacing="1">
    <text x="452" y="410">Digital Products &amp; Services</text>
    <text x="452" y="442">State Dept. for ICT &amp; Digital Economy, Kenya</text>
  </g>
  <line x1="452" y1="490" x2="1104" y2="490" stroke="${PAPER}" stroke-opacity=".18"/>
  <text x="452" y="532" font-family="Courier New, monospace" font-weight="bold" font-size="24" fill="${PAPER}" letter-spacing="2">sylvester-otieno.com</text>
</svg>`;

const outputs = {
  'favicon.svg': Buffer.from(logo),
  'favicon.ico': await ico([16, 32, 48]),
  'apple-touch-icon.png': await png(fullBleed, 180),
  'icon-192.png': await png(fullBleed, 192),
  'icon-512.png': await png(fullBleed, 512),
  'og-image.png': await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toBuffer(),
};

for (const [name, data] of Object.entries(outputs)) {
  await writeFile(new URL(name, pub), data);
  console.log(`public/${name}  ${data.length.toLocaleString('en-GB')} bytes`);
}
