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

/** Put a muted loop in public/video/ and set its path here to show it in the hero. */
export const showreel: string | null = null;

export const services = [
  { id: 'social', title: 'Social Media Content', line: 'Reels, posts and campaigns', items: ['Instagram Reels', 'Facebook Content', 'Social Media Posts', 'Promotional Campaigns', 'Story Design'] },
  { id: 'motion', title: 'Motion Graphics', line: 'Animation that moves your message', items: ['Kinetic Typography', '2D Animation', 'Animated Posters', 'Logo Animation', 'Explainer Videos'] },
  { id: 'advertising', title: 'Product Advertising', line: 'Product ads and launch videos', items: ['Product Commercials', 'Food Advertisements', 'Fashion Campaigns', 'Luxury Product Videos', 'Product Launch Videos'] },
  { id: 'editing', title: 'Video Editing', line: 'Your footage, finished', items: ['Short-form Video Editing', 'Corporate Videos', 'Colour Grading', 'Promotional Videos', 'YouTube Editing'] },
  { id: 'branding', title: 'Brand Identity', line: 'Logos and visual identities', items: ['Logo Design', 'Brand Guidelines', 'Colour Systems', 'Typography', 'Business Stationery', 'Brand Mockups'] },
  { id: 'monthly', title: 'Monthly Creative Content', line: 'Ongoing support for your brand', items: ['Monthly Content Packages', 'Promotional Reels', 'Campaign Visuals', 'Seasonal Promotions', 'Ongoing Creative Support'] },
];

export const projectPackages = [
  { id: 'starter', name: 'Starter', price: '€49', best: false, features: ['10 second video', 'Motion graphics', 'Basic custom concept', '1 revision', '1 format', 'Delivery in 4 days'] },
  { id: 'professional', name: 'Professional', price: '€99', best: true, features: ['20 second video', 'Motion graphics', 'Custom concept', 'Basic product animation', '2 revisions', '2 formats', 'Delivery in 6 days'] },
  { id: 'premium', name: 'Premium', price: '€199', best: false, features: ['30 second video', 'Motion graphics', 'Custom concept', 'Advanced product animation', '3 revisions', '3 formats', 'Delivery in 10 days'] },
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
export interface Project { title: string; kind: string; categories: Category[]; word: string; image?: string; video?: string }

// Concept projects are MEOCY's own samples, not client work. Add `video: '/video/x.mp4'` when a sample is ready.
export const projects: Project[] = [
  { title: 'Energy Drink', kind: 'Product Advertising', categories: ['Advertising'], word: 'CHARGE' },
  { title: 'Luxury Perfume', kind: 'Motion Commercial', categories: ['Motion', 'Advertising'], word: 'AURA' },
  { title: 'Luxury Burger', kind: 'Food Advertising', categories: ['Advertising'], word: 'BITE' },
  { title: 'Premium Watch', kind: 'Luxury Advertising', categories: ['Advertising'], word: 'TIME' },
  { title: 'Fashion Collection', kind: 'Social Media', categories: ['Social Media'], word: 'STYLE', image: '/work/fashion-08.jpg' },
  { title: 'Coffee Brand', kind: 'Product Advertising', categories: ['Advertising'], word: 'BREW' },
  { title: 'Gym Campaign', kind: 'Social Media', categories: ['Social Media'], word: 'PUSH' },
  { title: 'Tech Headphones', kind: 'Product Motion', categories: ['Motion', 'Advertising'], word: 'SOUND' },
  { title: 'Kinetic Typography', kind: 'Motion Graphics', categories: ['Motion'], word: 'MOVE' },
  { title: 'Corporate Identity', kind: 'Branding', categories: ['Branding'], word: 'FORM' },
  { title: 'Logo Animation', kind: 'Motion Design', categories: ['Motion', 'Branding'], word: 'MEOCY' },
  { title: 'MEOCY Agency Reel', kind: 'Showreel', categories: ['Motion'], word: 'REEL' },
];

export const faqs = [
  ['Can you work with businesses outside Italy?', 'Yes. Everything runs online: you send your brief and assets, we send previews and final files.'],
  ['What do I need to send?', 'Your logo, product photos or footage, brand guidelines if you have them, and any reference videos you like. A Drive or Dropbox link is ideal.'],
  ['How much does a project cost?', 'Project videos start at €49 and monthly content at €249. You receive a quotation to approve before production starts.'],
  ['How long does delivery take?', 'Starter takes 4 days, Professional 6 days and Premium 10 days. Larger projects get a timeline in the quotation.'],
  ['How many revisions are included?', 'One for Starter, two for Professional and three for Premium.'],
  ['Do I pay when I submit a request?', 'No. Submitting a request costs nothing. Payment terms are set out in your quotation.'],
  ['What is a concept project?', 'A sample we designed ourselves to show a style or format. It was not commissioned by a client.'],
];

// Project request form options (also validated by /api/project).
export const serviceOptions = ['Social Media Content', 'Motion Graphics', 'Product Advertisement', 'Video Editing', 'Logo & Branding', 'Monthly Content', 'Other'];
export const packageOptions = ['Not sure yet', ...projectPackages.map((p) => `${p.name} (${p.price})`), ...monthlyPackages.map((p) => `${p.name} monthly (${p.price})`)];
export const platformOptions = ['Instagram', 'Facebook', 'TikTok', 'YouTube', 'Website', 'Other'];
