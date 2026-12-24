// All agency content in one place. Edit text, prices and projects here.
export const contact = {
  email: 'hello@meocy.com',
  phone: '+39 379 105 1000',
  whatsapp: 'https://wa.me/393791051000',
  instagram: 'https://www.instagram.com/meocystudio/',
};

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Our Work' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About Us' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export const showreel = '/video/reel.mp4';

export const services = [
  { id: 'social', title: 'Social Media Content', line: 'Reels, posts and campaigns', about: 'Posts and reels that keep your brand active and recognisable.', gets: ['Creative concept', 'Branded layouts', 'Platform-ready export'], option: 'Social Media Content', examples: '/work', items: ['Instagram Reels', 'Facebook Content', 'Social Media Posts', 'Promotional Campaigns', 'Story Design'] },
  { id: 'motion', title: 'Motion Graphics', line: 'Animation that moves your message', about: 'Animation that explains, announces and gets attention.', gets: ['Custom animation', 'Branded typography', 'Platform-ready export'], option: 'Motion Graphics', examples: '/work', items: ['Kinetic Typography', '2D Animation', 'Animated Posters', 'Logo Animation', 'Explainer Videos'] },
  { id: 'advertising', title: 'Product Advertising', line: 'Product ads and launch videos', about: 'Turn your existing product photos into engaging commercials for social media, websites and campaigns.', gets: ['Custom creative concept', 'Product animation', 'Branded typography', 'Colour grading', 'Platform-ready export'], option: 'Product Advertisement', examples: '/work', items: ['Product Commercials', 'Food Advertisements', 'Fashion Campaigns', 'Luxury Product Videos', 'Product Launch Videos'] },
  { id: 'editing', title: 'Video Editing', line: 'Your footage, finished', about: 'Send us your raw footage and get a finished, ready-to-publish video.', gets: ['Editing and pacing', 'Colour grading', 'Platform-ready export'], option: 'Video Editing', examples: '/work', items: ['Short-form Video Editing', 'Corporate Videos', 'Colour Grading', 'Promotional Videos', 'YouTube Editing'] },
  { id: 'branding', title: 'Brand Identity', line: 'Logos and visual identities', about: 'A consistent identity your customers can recognise everywhere.', gets: ['Logo design', 'Colour and type system', 'Brand mockups'], option: 'Logo & Branding', examples: '/work', items: ['Logo Design', 'Brand Guidelines', 'Colour Systems', 'Typography', 'Business Stationery', 'Brand Mockups'] },
  { id: 'monthly', title: 'Monthly Creative Content', line: 'Ongoing support for your brand', about: 'A steady flow of reels and posts, planned month by month.', gets: ['Short reels', 'Posts', 'Seasonal promotions'], option: 'Monthly Content', examples: '/pricing', items: ['Monthly Content Packages', 'Promotional Reels', 'Campaign Visuals', 'Seasonal Promotions', 'Ongoing Creative Support'] },
];

export const projectPackages = [
  { id: 'starter', name: 'Starter', price: '€49', best: false, features: ['10 second video', 'Motion graphics', 'Basic custom concept', '1 revision', '1 format: 9:16, 1:1 or 16:9', 'Delivery in 4 days'] },
  { id: 'professional', name: 'Professional', price: '€99', best: true, features: ['20 second video', 'Motion graphics', 'Custom concept', 'Basic product animation', '2 revisions', '2 formats: 9:16, 1:1 or 16:9', 'Delivery in 6 days'] },
  { id: 'premium', name: 'Premium', price: '€199', best: false, features: ['30 second video', 'Motion graphics', 'Custom concept', 'Advanced product animation', '3 revisions', '3 formats: 9:16, 1:1 and 16:9', 'Delivery in 10 days'] },
];

export const monthlyPackages = [
  { id: 'essential', name: 'Essential', price: '€249', best: false, features: ['4 short reels', '4 posts'] },
  { id: 'growth', name: 'Growth', price: '€449', best: true, features: ['8 short reels', '8 posts'] },
  { id: 'business', name: 'Business', price: '€749', best: false, features: ['12 short reels', '12 posts'] },
];

export const priceNote = 'Prices apply to straightforward productions made with assets you provide. Complex commercials and brand identity projects are quoted separately.';

export const steps = [
  { title: 'Tell us your idea', body: 'Share your business, goals and creative references.' },
  { title: 'Send your assets', body: 'Send your logo, product photos, videos and brand guidelines as a Drive or Dropbox link.' },
  { title: 'We create', body: 'We develop the concept, design the visuals and bring them to life.' },
  { title: 'Review & receive', body: 'Review the project, request revisions and receive your final files.' },
];

export const reasons = [
  ['Worldwide service', 'Work with us from anywhere.'],
  ['Direct communication', 'Talk directly to your creative partner.'],
  ['Clear pricing', 'Know the project cost before we start.'],
  ['Platform ready', 'Content prepared for your chosen platforms.'],
  ['Custom creative', 'Designed around your brand.'],
  ['Flexible projects', 'One-off projects or monthly content.'],
];

export type Category = 'Motion' | 'Advertising' | 'Social Media' | 'Branding';
export interface Project { title: string; kind: string; categories: Category[]; slug: string; seconds: number }

// Concept projects are MEOCY's own samples, not client work. Each needs public/video/<slug>.mp4 and <slug>.jpg.
export const projects: Project[] = [
  { title: 'B12 + B5 Serum', kind: 'Skincare Campaign', categories: ['Advertising', 'Motion'], slug: 'serum', seconds: 16 },
  { title: 'Lime Drink', kind: 'Product Commercial', categories: ['Social Media', 'Advertising'], slug: 'photo-in-motion', seconds: 23 },
  { title: 'Brand World', kind: 'Brand Identity System', categories: ['Branding', 'Motion'], slug: 'brand-in-25', seconds: 30 },
  { title: 'MEOCY In Motion', kind: 'Motion Design', categories: ['Motion', 'Branding'], slug: 'in-motion', seconds: 12 },
  { title: 'Forma', kind: '3D Brand Film', categories: ['Motion', 'Branding'], slug: 'forma', seconds: 12 },
  { title: 'Agency Showreel', kind: 'Showreel', categories: ['Motion', 'Social Media'], slug: 'reel', seconds: 10 },
  { title: 'Monochrome Brand Campaign', kind: 'Brand Identity', categories: ['Branding'], slug: 'mono', seconds: 10 },
  { title: 'Corporate Identity System', kind: 'Brand Identity', categories: ['Branding'], slug: 'identity-2', seconds: 9 },
  { title: 'Identity Reveal', kind: 'Brand Identity', categories: ['Branding'], slug: 'identity', seconds: 12 },
  { title: 'Signature Logo Reveal', kind: 'Logo Animation', categories: ['Motion'], slug: 'signature', seconds: 5 },
  { title: 'Digital Lab Outro', kind: 'Logo Animation', categories: ['Motion'], slug: 'lab-outro', seconds: 5 },
];

export const faqs = [
  ['Can you create a commercial from a single product photo?', 'Yes. A clear product photo and your logo are enough to start. More angles give us more options.'],
  ['Do I need to ship my product to you?', 'No. For motion and advertising projects we work from the photos, footage and files you send online.'],
  ['Can I order more than one video?', 'Yes. Tell us how many you need in your request, or choose a monthly package.'],
  ['Can you work with businesses outside Italy?', 'Yes. Everything runs online: you send your brief and assets, we send previews and final files.'],
  ['What do I need to send?', 'Your logo, product photos or footage, brand guidelines if you have them, and any reference videos you like. A Drive or Dropbox link is ideal.'],
  ['How much does a project cost?', 'Project videos start at €49 and monthly content at €249. You receive a quotation to approve before production starts.'],
  ['How long does delivery take?', 'Starter takes 4 days, Professional 6 days and Premium 10 days. Larger projects get a timeline in the quotation.'],
  ['How many revisions are included?', 'One for Starter, two for Professional and three for Premium.'],
  ['Do I pay when I submit a request?', 'No. Submitting a request costs nothing. Payment terms are set out in your quotation.'],
  ['Can I use the video for paid advertising?', 'Tell us you plan to run it as an ad. Commercial usage depends on the agreed scope and the licences of any assets used, and is confirmed in your quotation.'],
  ['Is music included?', 'Music depends on the project and its licence. Your quotation states what is included and where it may be used.'],
  ['Is sound design included?', 'Tell us what you need in your request. Your quotation states what sound design is included.'],
  ['Do I get the editable source files?', 'Your quotation lists the files you will receive. If you need editable source files, ask for them before we start.'],
  ['Can you deliver in 4K?', 'It depends on the project and the quality of your source files. Ask in your request and we will confirm before you approve.'],
  ['Can my project stay confidential?', 'Yes, if we agree it in writing before we start. We will then not show the work in our portfolio or on social media.'],
  ['What if I cancel, or want a refund?', 'Tell us as early as possible. Cancellation and refund conditions are set out in your quotation, and your legal rights are not affected.'],
  ['Can I pay from another country?', 'We work with clients worldwide. The available payment methods are confirmed in your quotation before you pay anything.'],
  ['What is a concept project?', 'A sample we designed ourselves to show a style or format. It was not commissioned by a client.'],
];

// Project request form options. The packages offered depend on the service.
export const serviceOptions = ['Product Advertisement', 'Motion Graphics', 'Social Media Content', 'Monthly Content', 'Video Editing', 'Logo & Branding', 'Other'];
export const platformOptions = ['Not sure', 'Instagram', 'Facebook', 'TikTok', 'YouTube', 'Website', 'Other'];

const projectOption = (p: (typeof projectPackages)[number]) => `${p.name} (${p.price})`;
const monthlyOption = (p: (typeof monthlyPackages)[number]) => `${p.name} monthly (${p.price})`;

export function packagesFor(service: string): string[] {
  if (service === 'Monthly Content') return ['Not sure yet', ...monthlyPackages.map(monthlyOption)];
  if (['Product Advertisement', 'Motion Graphics', 'Social Media Content'].includes(service)) {
    return ['Not sure yet', ...projectPackages.map(projectOption), 'Custom quote'];
  }
  return ['Custom quote'];
}

/** Service and package to preselect for a ?package= link. */
export function selectionForPackage(id: string | null) {
  const monthly = monthlyPackages.find((p) => p.id === id);
  if (monthly) return { service: 'Monthly Content', pack: monthlyOption(monthly) };
  const project = projectPackages.find((p) => p.id === id);
  if (project) return { service: 'Product Advertisement', pack: projectOption(project) };
  return null;
}

/**
 * Proposed package terms. NOT shown on the site until the owner confirms music and asset
 * licensing, production capability, and monthly reel length and revision limits.
 * To publish: set TERMS_CONFIRMED to true.
 */
const TERMS_CONFIRMED = false;

const proposed: Record<string, string[]> = {
  starter: ['10 second video', 'Full HD', 'Basic motion graphics', 'Basic sound design', 'Optional licensed music', '1 revision', '1 aspect ratio: 9:16, 1:1 or 16:9', 'Delivery in 4 days'],
  professional: ['20 second video', 'Full HD', 'Standard product animation', 'Standard sound design', 'Licensed music', '2 revisions', '2 aspect ratios', 'Delivery in 6 days'],
  premium: ['30 second video', '4K available, subject to source quality', 'Advanced product animation', 'Advanced sound design', 'Licensed music', '3 revisions', '3 aspect ratios: 9:16, 1:1 and 16:9', 'Delivery in 10 days'],
  business: ['12 short reels', '12 social media posts', 'Monthly content calendar', 'Priority delivery', 'Campaign planning', 'Monthly creative review', 'Brand consistency review'],
};

if (TERMS_CONFIRMED) {
  for (const p of [...projectPackages, ...monthlyPackages]) p.features = proposed[p.id] ?? p.features;
}

/**
 * Before / after pairs. The section stays hidden while this list is empty.
 * Add only a genuine original product photo and the commercial actually made from it.
 */
export const beforeAfter: { title: string; before: string; after: string }[] = [];
