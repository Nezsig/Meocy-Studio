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
  { id: 'social', title: 'Social Media Content', line: 'Reels, posts and campaigns', about: 'Posts and reels that keep your brand active and recognisable.', gets: ['Creative concept', 'Branded layouts', 'Platform-ready export'], option: 'Social Media Content', examples: '/work?category=social-media', items: ['Instagram Reels', 'Facebook Content', 'Social Media Posts', 'Promotional Campaigns', 'Story Design'] },
  { id: 'motion', title: 'Motion Graphics', line: 'Animation that moves your message', about: 'Animation that explains, announces and gets attention.', gets: ['Custom animation', 'Branded typography', 'Platform-ready export'], option: 'Motion Graphics', examples: '/work?category=motion', items: ['Kinetic Typography', '2D Animation', 'Animated Posters', 'Logo Animation', 'Explainer Videos'] },
  { id: 'advertising', title: 'Product Advertising', line: 'Product ads and launch videos', about: 'Turn your existing product photos into engaging commercials for social media, websites and campaigns.', gets: ['Custom creative concept', 'Product animation', 'Branded typography', 'Colour grading', 'Platform-ready export'], option: 'Product Advertisement', examples: '/work?category=advertising', items: ['Product Commercials', 'Food Advertisements', 'Fashion Campaigns', 'Luxury Product Videos', 'Product Launch Videos'] },
  { id: 'editing', title: 'Video Editing', line: 'Your footage, finished', about: 'Send us your raw footage and get a finished, ready-to-publish video.', gets: ['Editing and pacing', 'Colour grading', 'Platform-ready export'], option: 'Video Editing', examples: '/work', items: ['Short-form Video Editing', 'Corporate Videos', 'Colour Grading', 'Promotional Videos', 'YouTube Editing'] },
  { id: 'branding', title: 'Brand Identity', line: 'Logos and visual identities', about: 'A consistent identity your customers can recognise everywhere.', gets: ['Logo design', 'Colour and type system', 'Brand mockups'], option: 'Logo & Branding', examples: '/work?category=branding', items: ['Logo Design', 'Brand Guidelines', 'Colour Systems', 'Typography', 'Business Stationery', 'Brand Mockups'] },
  { id: 'monthly', title: 'Monthly Creative Content', line: 'Ongoing support for your brand', about: 'A steady flow of reels and posts, planned month by month.', gets: ['Short reels', 'Posts', 'Seasonal promotions'], option: 'Monthly Content', examples: '/pricing#monthly', items: ['Monthly Content Packages', 'Promotional Reels', 'Campaign Visuals', 'Seasonal Promotions', 'Ongoing Creative Support'] },
];

// `example` is a project slug. Set it only after the owner confirms that the video matches the package.
export const projectPackages: { id: string; name: string; price: string; best: boolean; features: string[]; example?: string }[] = [
  { id: 'starter', name: 'Starter', price: '€49', best: false, features: ['One 10-second reel', 'Full HD', 'Up to 3 product images you provide', 'Basic product movement', 'Basic text animation and transitions', 'Logo integration', '1 revision', '1 aspect ratio: 9:16, 1:1 or 16:9', 'First preview in 4 working days'] },
  { id: 'professional', name: 'Professional', price: '€99', best: true, features: ['20 second video', 'Full HD', 'Standard product animation', 'Custom concept', '2 revisions', '2 aspect ratios: 9:16, 1:1 or 16:9', 'First preview in 6 working days'] },
  { id: 'premium', name: 'Premium', price: '€199', best: false, features: ['30 second video', '4K available*, confirmed in your quotation', 'Advanced product animation', 'Custom concept', '3 revisions', '3 aspect ratios: 9:16, 1:1 and 16:9', 'First preview in 10 working days'] },
];

export const monthlyPackages: typeof projectPackages = [
  { id: 'essential', name: 'Essential', price: '€249', best: false, features: ['4 reels, 10–15 seconds each', '4 static posts', '1 revision per item'] },
  { id: 'growth', name: 'Growth', price: '€449', best: true, features: ['8 reels, 10–15 seconds each', '8 static posts', '1 revision per item'] },
  { id: 'business', name: 'Business', price: '€749', best: false, features: ['12 reels, 10–20 seconds each', '12 static posts', '2 revisions per item', 'Monthly content calendar', 'Priority delivery', 'Campaign planning', 'Monthly creative review'] },
];

export const monthlyIncluded = ['Basic motion graphics', 'Animated typography', 'Product photo animation', 'Editing of footage you provide', 'Brand-consistent social media graphics'];
export const monthlyExcluded = ['Advanced 3D animation', 'Complex VFX', 'High-end cinematic commercials', 'Original filming', 'Paid stock assets', 'Paid music licensing', 'Social media account management', 'Advertising budget and paid ad management'];

export const projectTerms = [
  'Music is available upon request. Additional licensing costs may apply. Client-provided music with appropriate usage rights is accepted.',
  '*4K is subject to the quality of your source files and to production requirements.',
  'Editable source files are not part of standard packages. Where available, they are quoted separately.',
  'Commercial usage depends on the agreed scope and the licences of the assets used.',
];

export const starterExcludes = 'Starter does not include advanced 3D, complex VFX or high-end cinematic production.';
export const deliveryRule = 'Production starts after your written approval, receipt of all required files, confirmation of the creative brief and any agreed initial payment. Delivery times are counted in working days to the first preview; time spent waiting for your feedback is not counted. Final delivery and revision timelines are confirmed in your quotation.';
export const revisionRule = 'One revision is one round of feedback, sent together. It covers minor changes to text, colour, timing, layout and logo. New concepts, new products, major animation changes, extra length and extra formats are quoted separately.';
export const monthlyRule = 'Monthly services are paid in advance, with no long-term commitment and no automatic renewal at first: you confirm before each new month. Unused items do not roll over automatically. Cancellation and refund terms are confirmed in your quotation, subject to applicable law.';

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

export type Category = 'Advertising' | 'Motion' | 'Social Media' | 'Editing' | 'Branding';
// Order of the Work filters. A filter appears only when at least one project uses it.
export const categories: { key: Category; label: string; slug: string }[] = [
  { key: 'Advertising', label: 'Product Commercials', slug: 'advertising' },
  { key: 'Motion', label: 'Motion Graphics', slug: 'motion' },
  { key: 'Social Media', label: 'Social Media', slug: 'social-media' },
  { key: 'Editing', label: 'Video Editing', slug: 'editing' },
  { key: 'Branding', label: 'Brand Identity', slug: 'branding' },
];
export interface Project {
  title: string; kind: string; categories: Category[]; slug: string; seconds: number;
  // Optional, shown in the video popup only when filled in with real information.
  industry?: string; deliverables?: string; technique?: string; packageId?: 'starter' | 'professional' | 'premium';
}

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
  ['How long does delivery take?', `Starter takes 4 working days, Professional 6 and Premium 10, to the first preview. ${deliveryRule}`],
  ['How many revisions are included?', `Projects: one for Starter, two for Professional, three for Premium. Monthly: one per item for Essential and Growth, two for Business. ${revisionRule}`],
  ['How does monthly billing work?', monthlyRule],
  ['Do I pay when I submit a request?', 'No. Submitting a request costs nothing. Payment terms are set out in your quotation.'],
  ['Can I use the video for paid advertising?', 'Tell us you plan to run it as an ad. Commercial usage depends on the agreed scope and the licences of any assets used, and is confirmed in your quotation.'],
  ['Is music included?', 'Music is available upon request. Additional licensing costs may apply. Client-provided music with appropriate usage rights is accepted.'],
  ['Is sound design included?', 'Tell us what you need in your request. Your quotation states what sound design is included.'],
  ['Do I get the editable source files?', 'Editable source files are not part of standard packages. Where available, they are quoted separately.'],
  ['Can you deliver in 4K?', 'Starter and Professional are delivered in Full HD. For Premium, 4K is available subject to your source files and production requirements, and is confirmed in your quotation.'],
  ['Can my project stay confidential?', 'Yes, if we agree it in writing before we start. We will then not show the work in our portfolio or on social media.'],
  ['What if I cancel, or want a refund?', 'Tell us as early as possible. Cancellation and refund conditions are set out in your quotation, and your legal rights are not affected.'],
  ['Can I pay from another country?', 'We work with clients worldwide. The available payment methods are confirmed in your quotation before you pay anything.'],
  ['What is a concept project?', 'A sample we designed ourselves to show a style or format. It was not commissioned by a client.'],
];

// Project request form options. The packages offered depend on the service.
export const serviceOptions = ['Product Advertisement', 'Motion Graphics', 'Social Media Content', 'Monthly Content', 'Video Editing', 'Logo & Branding', 'Other'];
export const usageOptions = ['Not sure', 'Organic posts', 'Paid advertising', 'Both organic and paid'];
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
 * Before / after pairs. The section stays hidden while this list is empty.
 * Add only a genuine original product photo and the commercial actually made from it.
 */
export const beforeAfter: { title: string; before: string; after: string }[] = [];

/** Case studies stay hidden while this list is empty. Real briefs, assets and outputs only. */
export const caseStudies: { title: string; brief: string; assets: string[]; process: string[]; video: string }[] = [];

/** Mobile home page variation (preview only): these four, then "View All Projects". */
export const featuredSlugs = ['serum', 'photo-in-motion', 'brand-in-25', 'forma'];

/**
 * Dedicated project pages (preview prototype). Descriptions state only what can be seen in the video;
 * industry and production approach stay empty until the owner confirms them.
 * uploadDate is the day the video was first added to the website.
 */
export const projectPages: { slug: string; video: string; heading: string; description: string; approach?: string; uploadDate: string }[] = [
  {
    slug: 'b12-b5-serum', video: 'serum', uploadDate: '2026-12-24',
    heading: 'B12 + B5 Serum: skincare concept commercial',
    description: 'A vertical concept commercial for a serum: close-up views of the glass bottle, dropper and liquid texture, ending on the MEOCY wordmark. It is a MEOCY sample, not a client commission.',
  },
  {
    slug: 'lime-drink', video: 'photo-in-motion', uploadDate: '2026-12-24',
    heading: 'Lime Drink: product commercial concept',
    description: 'A vertical concept commercial for a lime drink: product photos become brand images and an animated ad, with the can, water splashes and short headlines. It is a MEOCY sample, not a client commission.',
  },
];

/** Dedicated service pages (preview only until the owner has read them). Add a service only with its own content. */
export const servicePages: { slug: string; serviceId: string; category: Category; title: string; intro: string; goodFor: string[]; youSend: string[]; questions: [string, string][] }[] = [
  {
    slug: 'product-advertising', serviceId: 'advertising', category: 'Advertising',
    title: 'Product video ads from the photos you already have',
    intro: 'You do not need to organise a shoot to start. Send your product photos and logo, tell us where the ad will run, and we build a short vertical, square or wide commercial around them. Original filming is not part of this service.',
    goodFor: ['A product launch on Instagram or Facebook', 'Showing a product on your website or shop', 'A seasonal offer or campaign', 'Testing a video ad before spending on a larger production'],
    youSend: ['Product images, as sharp and large as you have them', 'Your logo', 'The message or offer, in a sentence or two', 'Where the video will be used'],
    questions: [
      ['Can you make a video from product photos?', 'Yes. Basic product movement, text animation and your logo are part of the Starter package. Standard and advanced product animation come with Professional and Premium.'],
      ['What is not included in Starter?', 'Advanced 3D, complex VFX and high-end cinematic production.'],
      ['Can I use it for paid ads?', 'Tell us the intended use in your request. Commercial usage depends on the agreed scope and the licences of the assets used. Running the ads is not part of the service.'],
    ],
  },
  {
    slug: 'motion-graphics', serviceId: 'motion', category: 'Motion',
    title: 'Motion graphics that explain, announce and get noticed',
    intro: 'When a still design is not enough, animation gives your message an order: what to read first, what to notice next and what to do at the end. We animate type, logos, posters and simple explainers in your brand colours.',
    goodFor: ['Announcing an opening, event or new service', 'Turning a poster into a moving post', 'A logo animation for the start or end of your videos', 'Explaining how something works in a short video'],
    youSend: ['Your logo and brand colours or fonts, if you have them', 'The text that must appear', 'Any existing poster, artwork or reference video', 'The platform and aspect ratio you need'],
    questions: [
      ['Do I need a brand guide?', 'No. A logo is enough to start. If you have colours and fonts, send them so the animation matches.'],
      ['Is 3D included?', 'Advanced 3D animation is quoted separately.'],
      ['How many changes can I ask for?', 'It depends on the package. One revision is one round of feedback, sent together.'],
    ],
  },
];
