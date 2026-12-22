export const SITE = {
  name: 'Sonu Ojha',
  role: 'Founder, BeUdyami',
  mission: 'Every Freelancer an entrepreneur.',
  missionLine: 'Mission 2047',
  url: 'https://sonuojha.com',
  beudyamiUrl: 'https://beudyami.com',
  // Replace with real BeUdyami Business WhatsApp number (digits only, with country code)
  whatsappNumber: '910000000000',
  whatsappText: "Hi Sonu, I found you on sonuojha.com and would like to talk.",
  email: 'hello@beudyami.com',
  socials: {
    instagram: 'https://www.instagram.com/sonuojha.bu/',
    threads: 'https://www.threads.net/@sonuojha.bu',
    linkedin: 'https://www.linkedin.com/in/sonuojha1402/',
    beudyamiInstagram: 'https://www.instagram.com/beudyami/',
    beudyamiThreads: 'https://www.threads.net/@beudyami',
  },
};

export const PORTFOLIO_WORKS = [
  { id: 1, slug: 'beudyami', title: 'BeUdyami', tag: 'Flagship Venture', url: 'https://beudyami.com', image: '/works/beudyami.webp' },
  { id: 2, slug: 'rajumakeover', title: 'Raju Makeover', tag: 'Studio Website', url: 'https://rajumakeover.vercel.app', image: '/works/rajumakeover.webp' },
  { id: 3, slug: 'parichaybera', title: 'Dr Parichay Bera', tag: 'Healthcare Site', url: 'https://parichaybera.beudyami.com', image: '/works/parichaybera.webp' },
  { id: 4, slug: 'tripletree', title: 'Triple Tree', tag: 'Food & Hospitality', url: 'https://tripletree.beudyami.com', image: '/works/tripletree.webp' },
  { id: 5, slug: 'travelpedia', title: 'Travelpedia', tag: 'Interactive Maps', url: 'https://travelpedia.clickspschool.workers.dev', image: '/works/travelpedia.webp' },
  { id: 6, slug: 'clickcareer', title: 'ClickCareer', tag: 'Education Portal', url: 'https://clickcareer.in', image: '/works/clickcareer.webp' },
  { id: 7, slug: 'click-n-ride', title: 'Click-N-Ride', tag: 'Mobility Web App', url: 'https://click-n-ride.vercel.app', image: '/works/click-n-ride.webp' },
  { id: 8, slug: 'rajat-dubey', title: 'Rajat Dubey', tag: 'Personal Brand', url: 'https://rajat-dubey.vercel.app', image: '/works/rajat-dubey.webp' },
  { id: 9, slug: 'shamim-hair', title: 'Shamim Hair Expert', tag: 'Local Business', url: 'https://shamim-hair-wig-expert.vercel.app', image: '/works/shamim-hair.webp' },
  { id: 10, slug: 'makeup-studio', title: 'Makeup Studio', tag: 'Portfolio Build', url: 'https://makeup-artist-website-z76k.vercel.app', image: '/works/makeup-studio.webp' },
  { id: 11, slug: 'sanjay-ojha', title: 'Sanjay Kumar Ojha', tag: 'Advocate Portfolio', url: 'https://sanjay-kumar-ojha-advocate.vercel.app', image: '/works/sanjay-ojha.webp' },
  { id: 12, slug: 'radha-krishna', title: 'Radha Krishna Mobile', tag: 'Retail Website', url: 'https://radha-krishna-mobile.vercel.app', image: '/works/radha-krishna.webp' },
  { id: 13, slug: 'click-sp', title: 'Click SP', tag: 'Digital Tools', url: 'https://click-sp.vercel.app', image: '/works/click-sp.webp' },
  { id: 14, slug: 'clicksp-workers', title: 'Click SP Workers', tag: 'Edge Web App', url: 'https://clicksp.clickcareernow.workers.dev', image: '/works/clicksp-workers.webp' },
];

export const IDEA_CARDS = [
  { title: 'Dewey', category: 'ideas', href: '/writing/why-rote-learning-fails-dewey' },
  { title: 'Gramsci', category: 'ideas', href: '/ideas#gramsci' },
  { title: 'Sanatana Dharma', category: 'ideas', href: '/ideas#dharma' },
  { title: 'Cricket', category: 'culture', href: '/ideas#culture' },
  { title: 'Cinema & Joker', category: 'culture', href: '/ideas#culture' },
  { title: 'Markets', category: 'markets', href: '/writing/markets-are-arithmetic' },
  { title: 'Mission 2047', category: 'economic', href: '/writing/freelancing-is-not-a-business' },
  { title: 'Writers', category: 'culture', href: '/ideas#writers' },
  { title: 'AI & Python', category: 'economic', href: '/economic#web' },
  { title: 'GST & Tax', category: 'economic', href: '/economic#tax' },
];

export function whatsappUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage ?? SITE.whatsappText);
  return `https://wa.me/${SITE.whatsappNumber}?text=${msg}`;
}
