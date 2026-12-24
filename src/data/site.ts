export const SITE = {
  name: 'Sonu Ojha',
  role: 'Founder, BeUdyami',
  mission: 'Every Freelancer an entrepreneur.',
  missionLine: 'Mission 2047',
  url: 'https://sonuojha.com',
  beudyamiUrl: 'https://beudyami.com',
  // Replace with real BeUdyami Business WhatsApp number (digits only, with country code)
  whatsappNumber: '918789977515',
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
  { id: 12, slug: 'sandeep-mobile', title: 'Sandeep Mobile', tag: 'Mobile & Appliance Showroom, Shahpur', url: 'https://sandeepmobile.beudyami.com/', image: '/works/sandeep-mobile.webp' },
  { id: 13, slug: 'click-sp', title: 'Click SP', tag: 'Digital Tools', url: 'https://click-sp.vercel.app', image: '/works/click-sp.webp' },
  { id: 14, slug: 'clicksp-workers', title: 'Click SP Workers', tag: 'Edge Web App', url: 'https://clicksp.clickcareernow.workers.dev', image: '/works/clicksp-workers.webp' },
];

export interface TopicInfo {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'economic' | 'ideas' | 'markets' | 'culture';
  categoryLabel: string;
  tagline: string;
  intro: string;
}

export const TOPICS: TopicInfo[] = [
  {
    slug: 'education-dewey',
    title: 'Education & Dewey',
    shortTitle: 'Education & Dewey',
    category: 'ideas',
    categoryLabel: 'Education',
    tagline: 'Learning by doing, not memorizing for exams.',
    intro: 'Education is the biggest tool we have. Here I write about John Dewey, experiential teaching, and why rote learning fails curious minds.',
  },
  {
    slug: 'politics-gramsci',
    title: 'Politics & Gramsci',
    shortTitle: 'Politics & Gramsci',
    category: 'ideas',
    categoryLabel: 'Political Science',
    tagline: 'Power, institutions, narratives, and everyday common sense.',
    intro: 'Notes on political theory, cultural hegemony, society, and how institutions shape the ideas people accept without questioning.',
  },
  {
    slug: 'dharma-traditions',
    title: 'Sanatana Dharma & Abrahamic Traditions',
    shortTitle: 'Sanatana Dharma & Abrahamic Traditions',
    category: 'ideas',
    categoryLabel: 'Dharma & Thought',
    tagline: 'Civilizational philosophy, texts, and comparative thought.',
    intro: 'Reflections on Sanatana Dharma, Indian philosophical traditions, and comparative essays engaging with Abrahamic thought.',
  },
  {
    slug: 'sports-health',
    title: 'Sports & Health',
    shortTitle: 'Sports & Health',
    category: 'culture',
    categoryLabel: 'Sports & Health',
    tagline: 'Cricket, discipline, and daily energy.',
    intro: 'Game reading in cricket, emerging talents, daily movement, and building long-term physical and mental discipline.',
  },
  {
    slug: 'cinema-joker',
    title: 'Cinema & the Joker',
    shortTitle: 'Cinema & the Joker',
    category: 'culture',
    categoryLabel: 'Cinema & TV',
    tagline: 'Stories, TV shows, and morally ambiguous characters.',
    intro: 'Essays on cinema, television, storytelling, and why characters like the Joker stay with us longer than perfect heroes.',
  },
  {
    slug: 'markets-money',
    title: 'Markets & Money',
    shortTitle: 'Markets & Money',
    category: 'markets',
    categoryLabel: 'Markets',
    tagline: 'Arithmetic, risk, mutual funds, and chart structure.',
    intro: 'Educational research on mutual funds, trading arithmetic, compounding, and chart patterns. Strictly educational—no stock tips.',
  },
  {
    slug: 'mission-2047',
    title: 'Mission 2047',
    shortTitle: 'Mission 2047',
    category: 'economic',
    categoryLabel: 'Mission 2047',
    tagline: 'Every freelancer an entrepreneur.',
    intro: 'Thoughts on entrepreneurship, building durable businesses instead of trading hours, and helping India grow economically by 2047.',
  },
  {
    slug: 'books-writers',
    title: 'Books & Writers',
    shortTitle: 'Books & Writers',
    category: 'culture',
    categoryLabel: 'Reading',
    tagline: 'Books, thinkers, and ideas that stay.',
    intro: 'Reflections on historians, economists, philosophers, and storytellers whose writing shaped how I see the world.',
  },
  {
    slug: 'gst-tax',
    title: 'GST & Income Tax',
    shortTitle: 'GST & Income Tax',
    category: 'economic',
    categoryLabel: 'Taxation',
    tagline: 'Clear compliance systems since 2017.',
    intro: 'Practical explanations of GST, income tax, and clean compliance habits for Indian entrepreneurs and small businesses.',
  },
  {
    slug: 'humans-life',
    title: 'Humans & Life',
    shortTitle: 'Humans & Life',
    category: 'ideas',
    categoryLabel: 'Life & Society',
    tagline: 'First-principles notes on people, habits, and meaning.',
    intro: 'Candid reflections on human behavior, everyday systems, choices, and what makes a thoughtful life.',
  },
];

export const IDEA_CARDS = TOPICS.map((t) => ({
  title: t.shortTitle,
  category: t.category,
  href: `/topics/${t.slug}`,
}));

export function whatsappUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage ?? SITE.whatsappText);
  return `https://wa.me/${SITE.whatsappNumber}?text=${msg}`;
}
