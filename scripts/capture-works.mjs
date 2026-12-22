import { execFile } from 'node:child_process';
import { mkdir, unlink } from 'node:fs/promises';
import { promisify } from 'node:util';
import path from 'node:path';
import sharp from 'sharp';

const execFileAsync = promisify(execFile);
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT_DIR = path.resolve('public/works');

const WORKS = [
  { id: 'beudyami', url: 'https://beudyami.com' },
  { id: 'rajumakeover', url: 'https://rajumakeover.vercel.app' },
  { id: 'parichaybera', url: 'https://parichaybera.beudyami.com' },
  { id: 'tripletree', url: 'https://tripletree.beudyami.com' },
  { id: 'travelpedia', url: 'https://travelpedia.clickspschool.workers.dev' },
  { id: 'clickcareer', url: 'https://clickcareer.in' },
  { id: 'click-n-ride', url: 'https://click-n-ride.vercel.app' },
  { id: 'rajat-dubey', url: 'https://rajat-dubey.vercel.app' },
  { id: 'shamim-hair', url: 'https://shamim-hair-wig-expert.vercel.app' },
  { id: 'makeup-studio', url: 'https://makeup-artist-website-z76k.vercel.app' },
  { id: 'sanjay-ojha', url: 'https://sanjay-kumar-ojha-advocate.vercel.app' },
  { id: 'radha-krishna', url: 'https://radha-krishna-mobile.vercel.app' },
  { id: 'click-sp', url: 'https://click-sp.vercel.app' },
  { id: 'clicksp-workers', url: 'https://clicksp.clickcareernow.workers.dev' },
];

await mkdir(OUT_DIR, { recursive: true });

for (const w of WORKS) {
  const tmpPng = path.join(OUT_DIR, `${w.id}.png`);
  const outWebp = path.join(OUT_DIR, `${w.id}.webp`);
  try {
    await execFileAsync(
      CHROME,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--window-size=1280,800',
        '--virtual-time-budget=8000',
        `--screenshot=${tmpPng}`,
        w.url,
      ],
      { timeout: 30000 }
    );
    await sharp(tmpPng)
      .resize(800, 500, { fit: 'cover', position: 'top' })
      .webp({ quality: 82 })
      .toFile(outWebp);
    await unlink(tmpPng);
    console.log(`OK ${w.id} -> public/works/${w.id}.webp`);
  } catch (err) {
    console.error(`FAIL ${w.id}: ${err.message}`);
  }
}
