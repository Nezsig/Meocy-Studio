import { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/seo';

const PATHS = ['/', '/work', '/services', '/pricing', '/about', '/faq', '/contact', '/privacy', '/terms', '/cookie-policy'];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: path === '/' ? SITE_URL : `${SITE_URL}${path}` }));
}
