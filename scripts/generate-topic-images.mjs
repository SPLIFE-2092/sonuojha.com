import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const OUT = path.resolve('public/topics');
await mkdir(OUT, { recursive: true });

// Minimalist atmospheric editorial SVG artwork rendered to crisp WebP (<15KB each)
const ARTS = [
  {
    slug: 'education-dewey',
    accent: '#C9A227',
    bg1: '#1E1A12',
    bg2: '#3B2F18',
    motif: `
      <rect x="96" y="130" width="140" height="90" rx="6" fill="none" stroke="#C9A227" stroke-width="3" opacity="0.85"/>
      <rect x="108" y="142" width="116" height="66" rx="3" fill="#C9A227" opacity="0.14"/>
      <line x1="256" y1="110" x2="256" y2="230" stroke="#FAF7F2" stroke-width="2" opacity="0.35"/>
      <path d="M276 155 Q340 125 404 155 L404 220 Q340 190 276 220 Z" fill="none" stroke="#E8D9A8" stroke-width="2.5" opacity="0.8"/>
      <circle cx="340" cy="84" r="22" fill="#C9A227" opacity="0.22"/>
    `,
  },
  {
    slug: 'politics-gramsci',
    accent: '#8B9BB0',
    bg1: '#14181E',
    bg2: '#262E3A',
    motif: `
      <path d="M120 120 L256 62 L392 120 Z" fill="none" stroke="#8B9BB0" stroke-width="3" opacity="0.85"/>
      <line x1="152" y1="120" x2="152" y2="225" stroke="#CBD5E1" stroke-width="4" opacity="0.55"/>
      <line x1="204" y1="120" x2="204" y2="225" stroke="#CBD5E1" stroke-width="4" opacity="0.55"/>
      <line x1="256" y1="120" x2="256" y2="225" stroke="#CBD5E1" stroke-width="4" opacity="0.55"/>
      <line x1="308" y1="120" x2="308" y2="225" stroke="#CBD5E1" stroke-width="4" opacity="0.55"/>
      <line x1="360" y1="120" x2="360" y2="225" stroke="#CBD5E1" stroke-width="4" opacity="0.55"/>
      <rect x="112" y="225" width="288" height="14" rx="2" fill="#8B9BB0" opacity="0.45"/>
    `,
  },
  {
    slug: 'dharma-traditions',
    accent: '#D97724',
    bg1: '#1C140E',
    bg2: '#3F230E',
    motif: `
      <circle cx="256" cy="145" r="78" fill="#D97724" opacity="0.18"/>
      <circle cx="256" cy="145" r="46" fill="#F2B84B" opacity="0.22"/>
      <path d="M256 58 C232 108 210 132 256 178 C302 132 280 108 256 58 Z" fill="#F2B84B" opacity="0.85"/>
      <path d="M190 218 Q256 196 322 218" fill="none" stroke="#D97724" stroke-width="4" opacity="0.8"/>
      <ellipse cx="256" cy="222" rx="76" ry="12" fill="none" stroke="#F2B84B" stroke-width="2" opacity="0.45"/>
    `,
  },
  {
    slug: 'sports-health',
    accent: '#E07A2B',
    bg1: '#1A130D',
    bg2: '#3A2110',
    motif: `
      <ellipse cx="256" cy="168" rx="168" ry="62" fill="none" stroke="#E07A2B" stroke-width="3" opacity="0.75"/>
      <ellipse cx="256" cy="168" rx="112" ry="38" fill="#E07A2B" opacity="0.14"/>
      <line x1="256" y1="88" x2="256" y2="230" stroke="#FAF7F2" stroke-width="1.5" opacity="0.25"/>
      <circle cx="256" cy="116" r="18" fill="none" stroke="#FAF7F2" stroke-width="3" opacity="0.8"/>
      <path d="M110 92 Q256 34 402 92" fill="none" stroke="#E07A2B" stroke-width="2" stroke-dasharray="6 8" opacity="0.55"/>
    `,
  },
  {
    slug: 'cinema-joker',
    accent: '#4F7AA3',
    bg1: '#0F151D',
    bg2: '#1E2D40',
    motif: `
      <rect x="76" y="72" width="360" height="148" rx="6" fill="none" stroke="#4F7AA3" stroke-width="3" opacity="0.8"/>
      <rect x="92" y="88" width="24" height="18" fill="#4F7AA3" opacity="0.35"/>
      <rect x="92" y="136" width="24" height="18" fill="#4F7AA3" opacity="0.35"/>
      <rect x="92" y="184" width="24" height="18" fill="#4F7AA3" opacity="0.35"/>
      <rect x="396" y="88" width="24" height="18" fill="#4F7AA3" opacity="0.35"/>
      <rect x="396" y="136" width="24" height="18" fill="#4F7AA3" opacity="0.35"/>
      <rect x="396" y="184" width="24" height="18" fill="#4F7AA3" opacity="0.35"/>
      <circle cx="256" cy="146" r="42" fill="none" stroke="#FAF7F2" stroke-width="2.5" opacity="0.65"/>
      <polygon points="246,128 278,146 246,164" fill="#4F7AA3" opacity="0.85"/>
    `,
  },
  {
    slug: 'markets-money',
    accent: '#3F8F5F',
    bg1: '#0F1813',
    bg2: '#183324',
    motif: `
      <line x1="72" y1="220" x2="440" y2="220" stroke="#3F8F5F" stroke-width="2" opacity="0.4"/>
      <polyline points="82,202 146,174 202,190 264,132 328,150 426,80" fill="none" stroke="#5CC486" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <rect x="136" y="160" width="18" height="44" fill="#3F8F5F" opacity="0.45"/>
      <rect x="255" y="118" width="18" height="58" fill="#5CC486" opacity="0.6"/>
      <rect x="319" y="138" width="18" height="36" fill="#C96F5A" opacity="0.5"/>
      <rect x="412" y="72" width="18" height="72" fill="#5CC486" opacity="0.85"/>
    `,
  },
  {
    slug: 'mission-2047',
    accent: '#D4AF37',
    bg1: '#141210',
    bg2: '#232018',
    motif: `
      <rect x="76" y="76" width="360" height="42" fill="#E07A2B" opacity="0.72"/>
      <rect x="76" y="122" width="360" height="42" fill="#FAF7F2" opacity="0.16"/>
      <rect x="76" y="168" width="360" height="42" fill="#2E7D4F" opacity="0.72"/>
      <circle cx="256" cy="143" r="17" fill="none" stroke="#D4AF37" stroke-width="2.5"/>
      <circle cx="256" cy="143" r="4" fill="#D4AF37"/>
    `,
  },
  {
    slug: 'books-writers',
    accent: '#9C6F44',
    bg1: '#18130E',
    bg2: '#332418',
    motif: `
      <rect x="92" y="96" width="38" height="130" rx="3" fill="#9C6F44" opacity="0.55"/>
      <rect x="138" y="76" width="44" height="150" rx="3" fill="#C9A227" opacity="0.35"/>
      <rect x="190" y="108" width="34" height="118" rx="3" fill="#9C6F44" opacity="0.4"/>
      <rect x="234" y="84" width="48" height="142" rx="3" fill="#7B2D26" opacity="0.55"/>
      <rect x="292" y="102" width="40" height="124" rx="3" fill="#9C6F44" opacity="0.5"/>
      <rect x="342" y="78" width="42" height="148" rx="3" fill="#EDE6DA" opacity="0.22"/>
      <line x1="72" y1="226" x2="440" y2="226" stroke="#C9A227" stroke-width="3" opacity="0.65"/>
    `,
  },
  {
    slug: 'gst-tax',
    accent: '#9E3A32',
    bg1: '#1A1110',
    bg2: '#361A17',
    motif: `
      <rect x="116" y="64" width="136" height="168" rx="6" fill="none" stroke="#C96F5A" stroke-width="3" opacity="0.8"/>
      <line x1="140" y1="100" x2="228" y2="100" stroke="#FAF7F2" stroke-width="2" opacity="0.5"/>
      <line x1="140" y1="126" x2="212" y2="126" stroke="#FAF7F2" stroke-width="2" opacity="0.35"/>
      <line x1="140" y1="152" x2="224" y2="152" stroke="#FAF7F2" stroke-width="2" opacity="0.35"/>
      <rect x="282" y="96" width="114" height="136" rx="8" fill="#7B2D26" opacity="0.45" stroke="#C96F5A" stroke-width="2.5"/>
      <rect x="300" y="114" width="78" height="28" rx="3" fill="#FAF7F2" opacity="0.2"/>
      <circle cx="316" cy="170" r="7" fill="#E8D9A8" opacity="0.7"/>
      <circle cx="340" cy="170" r="7" fill="#E8D9A8" opacity="0.7"/>
      <circle cx="364" cy="170" r="7" fill="#E8D9A8" opacity="0.7"/>
      <circle cx="316" cy="198" r="7" fill="#E8D9A8" opacity="0.7"/>
      <circle cx="340" cy="198" r="7" fill="#E8D9A8" opacity="0.7"/>
      <circle cx="364" cy="198" r="7" fill="#C9A227" opacity="0.9"/>
    `,
  },
  {
    slug: 'humans-life',
    accent: '#C47A7A',
    bg1: '#1A1313',
    bg2: '#352121',
    motif: `
      <circle cx="204" cy="116" r="28" fill="#C47A7A" opacity="0.45"/>
      <path d="M150 220 C150 170 258 170 258 220" fill="#C47A7A" opacity="0.35"/>
      <circle cx="308" cy="126" r="24" fill="#E8D9A8" opacity="0.38"/>
      <path d="M262 220 C262 178 354 178 354 220" fill="#E8D9A8" opacity="0.28"/>
      <path d="M120 76 Q256 32 392 76" fill="none" stroke="#C47A7A" stroke-width="2" opacity="0.45"/>
    `,
  },
];

for (const art of ARTS) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="280" viewBox="0 0 512 280">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${art.bg1}"/>
          <stop offset="100%" stop-color="${art.bg2}"/>
        </linearGradient>
      </defs>
      <rect width="512" height="280" fill="url(#bg)"/>
      ${art.motif}
    </svg>
  `;
  await sharp(Buffer.from(svg))
    .webp({ quality: 82 })
    .toFile(path.join(OUT, `${art.slug}.webp`));
  console.log(`OK public/topics/${art.slug}.webp`);
}
